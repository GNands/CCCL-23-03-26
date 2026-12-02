<?php
/**
 * Puente entre la web del CCCL y el CMS.
 *
 * La web (en el navegador) llama a:  /cms.php?collection=el-centro-contenido
 * Este archivo añade la clave secreta, consulta el CMS y devuelve el JSON.
 * Así la clave nunca llega al navegador del visitante.
 *
 * CONFIGURACIÓN: este archivo lee la clave de "cms-config.php", que debe estar
 * FUERA de public_html (una carpeta más arriba). Ver cms-config.example.php.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function responder($status, $body)
{
    http_response_code($status);
    echo is_string($body) ? $body : json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    responder(405, ['error' => 'Solo se permite GET']);
}

// 1. Cargar la configuración (primero fuera de public_html, luego junto a este archivo).
$config = null;
foreach ([dirname(__DIR__) . '/cms-config.php', __DIR__ . '/cms-config.php'] as $ruta) {
    if (is_file($ruta)) {
        $config = require $ruta;
        break;
    }
}
if (!is_array($config) || empty($config['api_url']) || empty($config['project_id']) || empty($config['api_key'])) {
    responder(500, ['error' => 'Falta configurar cms-config.php en el servidor']);
}

// 2. Validar los parámetros que llegan desde la web.
$collection = $_GET['collection'] ?? '';
if (!preg_match('/^[a-z0-9][a-z0-9-]{0,80}$/', $collection)) {
    responder(400, ['error' => 'Colección no válida']);
}

$allowed = $config['collections'] ?? null; // lista opcional de colecciones permitidas
if (is_array($allowed) && !in_array($collection, $allowed, true)) {
    responder(404, ['error' => 'Colección no disponible']);
}

$query = [];
if (isset($_GET['slug']) && $_GET['slug'] !== '') {
    if (!preg_match('/^[A-Za-z0-9_-]{1,120}$/', $_GET['slug'])) {
        responder(400, ['error' => 'Slug no válido']);
    }
    $query['slug'] = $_GET['slug'];
} else {
    $query['limit'] = max(1, min(100, (int) ($_GET['limit'] ?? 100)));
    $query['offset'] = max(0, (int) ($_GET['offset'] ?? 0));
}

// 3. Caché corta en disco para no consultar el CMS en cada visita.
$cacheSeconds = (int) ($config['cache_seconds'] ?? 60);
$cacheDir = sys_get_temp_dir() . '/cccl-cms-cache';
$cacheFile = $cacheDir . '/' . sha1($collection . '?' . http_build_query($query)) . '.json';

if ($cacheSeconds > 0 && is_file($cacheFile) && (time() - filemtime($cacheFile)) < $cacheSeconds) {
    header('X-CMS-Cache: HIT');
    header('Cache-Control: public, max-age=' . $cacheSeconds);
    responder(200, file_get_contents($cacheFile));
}

// 4. Consultar el CMS.
$url = rtrim($config['api_url'], '/') . '/api/v1/' . rawurlencode($config['project_id'])
    . '/' . rawurlencode($collection) . '?' . http_build_query($query);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $config['api_key'],
        'Accept: application/json',
    ],
]);
$body = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($body === false || $status === 0) {
    // Si el CMS no responde, devolvemos la última copia guardada (aunque sea antigua).
    if (is_file($cacheFile)) {
        header('X-CMS-Cache: STALE');
        responder(200, file_get_contents($cacheFile));
    }
    responder(502, ['error' => 'No se pudo conectar con el CMS']);
}

if ($status === 200) {
    if ($cacheSeconds > 0) {
        if (!is_dir($cacheDir)) {
            @mkdir($cacheDir, 0700, true);
        }
        @file_put_contents($cacheFile, $body, LOCK_EX);
    }
    header('X-CMS-Cache: MISS');
    header('Cache-Control: public, max-age=' . $cacheSeconds);
    responder(200, $body);
}

// Errores del CMS (401 clave incorrecta, 404 colección inexistente, etc.).
responder($status, ['error' => 'El CMS respondió con un error', 'status' => $status]);

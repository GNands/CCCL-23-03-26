<?php
/**
 * EJEMPLO de configuración del puente con el CMS.
 *
 * 1. Copia este archivo y renómbralo a "cms-config.php".
 * 2. Rellena los valores (los mismos que el CMS muestra en API > Conexión > "Copiar .env").
 * 3. En cPanel, súbelo a tu carpeta de inicio, UNA CARPETA POR ENCIMA de public_html
 *    (por ejemplo /home/tuusuario/cms-config.php). Así nadie puede descargarlo desde la web.
 *
 * Nunca subas cms-config.php a GitHub.
 */
return [
    'api_url'       => 'https://cms-blond-pi.vercel.app', // CMS_API_URL
    'project_id'    => 'ID_DEL_PROYECTO',                 // CMS_PROJECT_ID
    'api_key'       => 'CLAVE_DEL_PROYECTO',              // CMS_API_KEY (secreta)
    'cache_seconds' => 60,  // cuántos segundos se guarda una respuesta antes de volver a preguntar al CMS
    'collections'   => [    // colecciones que la web puede pedir
        'el-centro-contenido',
        'el-centro-diapositivas',
        'textos-del-sitio',
        'tarjetas',
        'galerias',
        'eventos',
        'directorio-artistas',
        'articulos',
    ],
];

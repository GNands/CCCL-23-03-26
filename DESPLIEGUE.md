# Cómo funciona la conexión con el CMS y cómo subir la web

## La idea en una frase

La web es estática (HTML, CSS y JS). Cuando un visitante abre una página, su navegador
pide el contenido a **`/cms.php`**, un pequeño archivo PHP que vive en tu hosting.
Ese PHP tiene la clave secreta, consulta el CMS y devuelve los datos. La clave nunca
llega al navegador.

```
Visitante ──> /cms.php (tu hosting, guarda la clave) ──> CMS (cms-blond-pi.vercel.app)
```

Si el CMS no responde, la página muestra el texto de respaldo que ya trae el código,
así la web nunca queda vacía.

## Qué está conectado hoy

Página **El Centro** (`/el-centro`):

| Parte de la página            | Colección del CMS        | Registro (slug / tipo de bloque)      |
|-------------------------------|--------------------------|---------------------------------------|
| Portada (Somos…)              | el-centro-contenido      | `somos`                               |
| Pestañas Quiénes somos / Qué perseguimos | el-centro-diapositivas | un registro por pestaña; cada párrafo del Texto es una diapositiva |
| El Director                   | el-centro-contenido      | `director`                            |
| El Legado (encabezado)        | el-centro-contenido      | `legado`                              |
| El Legado (personas)          | el-centro-contenido      | tipo de bloque `persona`              |
| Línea de tiempo (encabezado)  | el-centro-contenido      | `linea-tiempo`                        |
| Línea de tiempo (hitos)       | el-centro-contenido      | tipo de bloque `hito`                 |
| Botón flotante                | el-centro-contenido      | `agenda-cta`                          |

El campo **Orden** decide el orden de personas, hitos y pestañas.

## Probar en tu PC (`npm run dev`)

1. En el CMS: **API > Conexión > Copiar .env**.
2. Pega esas tres líneas en el archivo `.env` (o `.env.local`) de la carpeta del proyecto:
   `CMS_API_URL`, `CMS_PROJECT_ID`, `CMS_API_KEY`. Usa `https://cms-blond-pi.vercel.app` como `CMS_API_URL`.
3. `npm run dev` y abre http://localhost:3000/el-centro

## Subir a Banahosting (cPanel)

1. `npm run build` → se crea la carpeta **`out`**.
2. Comprime el **contenido** de `out` en un zip (no la carpeta en sí).
3. cPanel > **Administrador de archivos** > `public_html` > **Cargar** el zip > **Extraer**.
4. Copia `cms-config.example.php`, renómbralo a **`cms-config.php`**, rellena el ID y la clave del proyecto
   y súbelo **una carpeta por encima de `public_html`** (tu carpeta de inicio). Así nadie puede descargarlo.
5. Comprueba: abre `https://tu-dominio/cms.php?collection=el-centro-contenido`. Debe mostrar JSON con `data`.
6. Abre `https://tu-dominio/el-centro/`.

Cuando el cliente edite y **publique** algo en el CMS, se verá en la web en un máximo de 60 segundos
(se puede cambiar con `cache_seconds` en `cms-config.php`). No hace falta volver a subir nada.

Solo hay que repetir los pasos 1–3 cuando cambie el **código** o el diseño de la web.

## Si algo falla

| Lo que ves en `/cms.php?collection=…`        | Qué significa                                   |
|----------------------------------------------|-------------------------------------------------|
| `Falta configurar cms-config.php`            | El archivo no está o está en otra carpeta        |
| `El CMS respondió con un error`, status 401  | La clave es incorrecta o fue rotada/revocada    |
| `Colección no disponible`                    | Falta añadir la colección en `collections` de `cms-config.php` |
| `No se pudo conectar con el CMS`             | El hosting no llega al CMS (revisa que PHP tenga cURL) |

## Añadir una colección nueva

1. Créala y publica registros en el CMS.
2. Añádela a la lista `collections` de `cms-config.php` en el servidor.
3. En el componente, usa `useCmsCollection('nombre-de-la-coleccion')` de `lib/cms.ts`.

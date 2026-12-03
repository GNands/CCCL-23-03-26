# Guía rápida del CMS (para quien edita el contenido)

Todo se edita en el CMS. Después de **Guardar y publicar**, el cambio se ve en la web en menos de un minuto (el hosting guarda una copia por 60 segundos). Solo se muestran los registros en estado **Publicado**.

Estos textos se usan en la versión en español. La versión en inglés sigue usando los textos que trae el código.

## Dónde editar cada cosa

| Quiero cambiar… | Colección | Cómo encontrarlo |
|---|---|---|
| Portada, títulos de cada sección de la landing, botón final | `textos-del-sitio` | Página `inicio`, Sección `portada`, `el-centro`, `creacion`, `agenda`, `educatividad`, `trabajemos-juntos`, `recursos`, `cta-final` |
| Textos de la cabecera de cada subpágina | `textos-del-sitio` | Página `creacion`, `agenda`, `educatividad`, `trabajemos-juntos`, `recursos`, `galeria`, `directorio`, `contacto`, `pie-de-pagina` |
| Proyectos de Creación, programas de Educatividad, servicios, categorías de Recursos | `tarjetas` | Se separan por Página y Sección (`creacion/proyectos`, `educatividad/programas`, `trabajemos-juntos/servicios`, `recursos/categorias`) |
| Eventos de la Agenda (fecha, hora, lugar, precio, imagen, video) | `eventos` | Un registro por evento |
| Fotos y videos de la galería | `galerias` | Un registro por foto; Tipo de medio `image` o `video` |
| Artistas del directorio | `directorio-artistas` | Un registro por artista |
| Artículos | `articulos` | Un registro por artículo |
| Página "El Centro" | `el-centro-contenido` y `el-centro-diapositivas` | Ver el tipo de bloque de cada registro |

El menú (header) no se edita desde el CMS.

## Campos de `textos-del-sitio`

- **Title**: el título principal.
- **Etiqueta**: la frase pequeña que va encima del título.
- **Subtítulo**: la línea debajo del título.
- **Texto**: el párrafo. En las portadas de subpáginas, es la lista de palabras que cambian solas, una por línea o separadas por comas.
- **Texto del botón / Enlace del botón** (y el 2): botones con su dirección (por ejemplo `/contacto`).
- **Imagen / Video (enlace)**: solo la portada usa video.

### Palabra que cambia sola: la marca `{}`

En las portadas de Creación, Agenda, Educatividad y Trabajemos juntos, el título lleva `{}` donde aparece la palabra animada. Ejemplo: `Vive la {} en primera fila`. No borres el `{}`; las palabras se cambian en el campo **Texto**.

En títulos con una palabra destacada (por ejemplo "Chimango Lares"), la última palabra sale con otro estilo.

## Agregar o cambiar una imagen

En el campo de imagen elige **Cambiar archivo** y usa **Subir archivo** (hasta 4 MB) o **Agregar archivo por URL** (escribe un nombre, pega la dirección directa y elige el formato).

## Agregar una tarjeta nueva

Crea un registro en `tarjetas` con la misma Página y Sección que las demás y un **Orden** nuevo. Aparece en la web sola. La página de detalle de una tarjeta nueva todavía no se crea sola; eso necesita un cambio en el código.

## Lo que todavía vive en el código

- Las páginas de detalle (`/creacion/...`, `/agenda/...`, etc.) y sus textos largos.
- La reseña de cada evento, las habilidades de cada artista, el árbol de categorías de artículos, los formularios y los enlaces del pie de página.
- Las imágenes de los carruseles de El Centro, Trabajemos juntos y Educatividad (de la segunda en adelante).

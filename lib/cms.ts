'use client';

/**
 * Conexión con el CMS (https://cms-blond-pi.vercel.app).
 *
 * El navegador NUNCA habla directo con el CMS, porque la consulta necesita la
 * clave del proyecto y esa clave no puede quedar visible en la web.
 * En su lugar pedimos los datos a nuestro propio "puente":
 *   - En el hosting (cPanel): /cms.php  (archivo public/cms.php)
 *   - En desarrollo (npm run dev): /cms.php se redirige a app/api/cms/route.dev.ts
 * El puente añade la clave, consulta el CMS y nos devuelve el JSON.
 */

import { useEffect, useState } from 'react';
import { useAppContext } from '@/components/app-provider';

/** Un registro tal como lo entrega el CMS: id, slug, fecha y sus campos por clave API. */
export type CmsRecord = {
  id: string;
  slug: string;
  [campo: string]: unknown;
};

type CmsListResponse = { data?: CmsRecord[]; nextOffset?: number | null };

const PROXY_URL = '/cms.php';

// Guardamos cada consulta para no repetirla si dos componentes piden la misma colección.
const cache = new Map<string, Promise<CmsRecord[]>>();

/** Pide todos los registros publicados de una colección. */
export function getCollection(collection: string): Promise<CmsRecord[]> {
  const cached = cache.get(collection);
  if (cached) return cached;

  const request = fetch(`${PROXY_URL}?collection=${encodeURIComponent(collection)}`)
    .then(async (res) => {
      if (!res.ok) throw new Error(`CMS respondió ${res.status}`);
      const json = (await res.json()) as CmsListResponse;
      return Array.isArray(json.data) ? json.data : [];
    })
    .catch((error) => {
      cache.delete(collection); // permite reintentar en la próxima visita
      console.warn(`[CMS] No se pudo cargar "${collection}". Se muestra el contenido de respaldo.`, error);
      return [] as CmsRecord[];
    });

  cache.set(collection, request);
  return request;
}

/**
 * Hook de React: devuelve los registros de una colección.
 * Mientras cargan (o si el CMS falla) devuelve una lista vacía, así cada
 * componente sigue mostrando su contenido de respaldo.
 */
export function useCmsCollection(collection: string): CmsRecord[] {
  const [records, setRecords] = useState<CmsRecord[]>([]);

  useEffect(() => {
    let active = true;
    getCollection(collection).then((data) => {
      if (active) setRecords(data);
    });
    return () => {
      active = false;
    };
  }, [collection]);

  return records;
}

/**
 * Devuelve true cuando ya terminó de consultar las colecciones (con datos o sin ellos,
 * si el CMS falló). Sirve para no mostrar el contenido de respaldo y luego cambiarlo
 * por el del CMS segundos después (el "parpadeo").
 */
export function useCmsReady(collections: string[]): boolean {
  const [ready, setReady] = useState(false);
  const key = collections.join('|');

  useEffect(() => {
    let active = true;
    Promise.all(key.split('|').map(getCollection)).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [key]);

  return ready;
}

/* ------------------------------------------------------------------ */
/* Ayudantes para leer campos sin romper la web si vienen vacíos.      */
/* ------------------------------------------------------------------ */

/** Texto de un campo; si viene vacío devuelve el respaldo. */
export function text(record: CmsRecord | undefined, field: string, fallback = ''): string {
  const value = record?.[field];
  if (typeof value === 'string' && value.trim() !== '') return value.trim();
  if (typeof value === 'number') return String(value);
  return fallback;
}

/** Número de un campo (por ejemplo "orden"). */
export function num(record: CmsRecord | undefined, field: string, fallback = 0): number {
  const value = record?.[field];
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '' && !isNaN(Number(value))) return Number(value);
  return fallback;
}

/** URL de imagen: acepta texto simple o un campo de medios ([{ url, alt }]). */
export function imageUrl(record: CmsRecord | undefined, field: string, fallback = ''): string {
  const value = record?.[field];
  if (Array.isArray(value) && value[0] && typeof value[0] === 'object' && 'url' in value[0]) {
    const url = (value[0] as { url?: unknown }).url;
    if (typeof url === 'string' && url) return url;
  }
  return text(record, field, fallback);
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/**
 * Convierte un campo de texto enriquecido en una lista de párrafos de texto plano.
 * Funciona si el CMS envía HTML (<p>…</p>) o texto con saltos de línea.
 * Mostramos texto plano (sin HTML) por seguridad.
 */
export function paragraphs(record: CmsRecord | undefined, field: string, fallback: string[] = []): string[] {
  const raw = record?.[field];
  if (typeof raw !== 'string' || raw.trim() === '') return fallback;

  const parts = raw.includes('<')
    ? raw.split(/<\/p>|<br\s*\/?>|<\/h\d>|<\/li>/i).map((p) => p.replace(/<[^>]+>/g, ''))
    : raw.split(/\n\s*\n|\r?\n/);

  const result = parts.map((p) => decodeEntities(p).trim()).filter(Boolean);
  return result.length ? result : fallback;
}

/** Lista separada por comas o saltos de línea (p. ej. "palabras_rotativas" o "galeria"). */
export function list(record: CmsRecord | undefined, field: string, fallback: string[] = []): string[] {
  const raw = record?.[field];
  if (typeof raw !== 'string' || raw.trim() === '') return fallback;
  const plain = decodeEntities(raw.replace(/<[^>]+>/g, '\n'));
  const items = plain
    .split(/[,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length ? items : fallback;
}

/** Ordena registros por su campo "orden". */
export function byOrder(records: CmsRecord[]): CmsRecord[] {
  return [...records].sort((a, b) => num(a, 'orden') - num(b, 'orden'));
}

/* ------------------------------------------------------------------ */
/* Textos del sitio (colección "textos-del-sitio")                     */
/* ------------------------------------------------------------------ */

/** Primer campo con texto entre varias claves posibles (por si el CMS nombra distinto un campo). */
export function pick(record: CmsRecord | undefined, fields: string[], fallback = ''): string {
  for (const f of fields) {
    const v = text(record, f);
    if (v) return v;
  }
  return fallback;
}

/**
 * Devuelve una función para obtener el registro de una sección de una página
 * de la colección "textos-del-sitio". Ejemplo: const sec = useSiteSections('inicio'); sec('portada').
 * Si no está en español, o el CMS no responde, devuelve undefined y la web usa su texto de respaldo.
 */
export function useSiteSections(pagina: string, enabled = true): (seccion: string) => CmsRecord | undefined {
  const registros = useCmsCollection('textos-del-sitio');
  return (seccion: string) =>
    enabled
      ? registros.find((r) => text(r, 'pagina') === pagina && text(r, 'seccion') === seccion)
      : undefined;
}

/** Separa un título en "todo menos la última palabra" y "última palabra" (la última va con otro estilo). */
export function splitLast(title: string): [string, string] {
  const i = title.trim().lastIndexOf(' ');
  return i < 0 ? ['', title.trim()] : [title.slice(0, i).trim(), title.slice(i + 1).trim()];
}

/** Tarjetas (colección "tarjetas") de una página y sección, ordenadas por "orden". Vacío si no es español o falla el CMS. */
export function useCards(pagina: string, seccion: string, enabled = true): CmsRecord[] {
  const registros = useCmsCollection('tarjetas');
  if (!enabled) return [];
  return byOrder(registros.filter((r) => text(r, 'pagina') === pagina && text(r, 'seccion') === seccion));
}

/** Convierte una fecha del CMS ("2025-05-16" o "2025-05-16T00:00:00Z") a "16/05/2025". */
export function formatDate(value: string, fallback = ''): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : fallback;
}

const MESES_CORTOS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

/** Convierte "2023-10-01" en "Oct 2023". */
export function monthYear(value: string, fallback = ''): string {
  const m = /^(\d{4})-(\d{2})/.exec(value);
  return m ? `${MESES_CORTOS[Number(m[2]) - 1] ?? m[2]} ${m[1]}` : fallback;
}

/** Registro de una sección de una página, ya filtrado por idioma (solo español usa el CMS). */
export function useSection(pagina: string, seccion: string): CmsRecord | undefined {
  const { language } = useAppContext();
  return useSiteSections(pagina, language === 'es')(seccion);
}

/**
 * Divide un título con la marca "{}" en lo que va antes y después de la palabra animada.
 * Ejemplo: "Vive la {} en primera fila" → ["Vive la", "en primera fila"].
 * Sin marca, todo el título va antes de la palabra animada.
 */
export function splitSlot(title: string): [string, string] {
  const i = title.indexOf('{}');
  return i < 0 ? [title.trim(), ''] : [title.slice(0, i).trim(), title.slice(i + 2).trim()];
}

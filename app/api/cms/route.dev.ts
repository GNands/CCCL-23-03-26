/**
 * SOLO PARA DESARROLLO (npm run dev).
 * Imita a public/cms.php para que puedas probar la conexión con el CMS en tu PC.
 * Usa las variables de tu archivo .env: CMS_API_URL, CMS_PROJECT_ID y CMS_API_KEY.
 * En el build final (npm run build) este archivo se ignora.
 */
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { CMS_API_URL, CMS_PROJECT_ID, CMS_API_KEY } = process.env;
  if (!CMS_API_URL || !CMS_PROJECT_ID || !CMS_API_KEY) {
    return NextResponse.json({ error: 'Faltan CMS_API_URL, CMS_PROJECT_ID o CMS_API_KEY en .env' }, { status: 500 });
  }

  const params = request.nextUrl.searchParams;
  const collection = params.get('collection') ?? '';
  if (!/^[a-z0-9][a-z0-9-]{0,80}$/.test(collection)) {
    return NextResponse.json({ error: 'Colección no válida' }, { status: 400 });
  }

  const base = `${CMS_API_URL.replace(/\/$/, '')}/api/v1/${encodeURIComponent(CMS_PROJECT_ID)}/${encodeURIComponent(collection)}`;
  const consultar = (query: URLSearchParams) =>
    fetch(`${base}?${query}`, {
      headers: { Authorization: `Bearer ${CMS_API_KEY}`, Accept: 'application/json' },
      cache: 'no-store',
    });
  const json = (body: string, status: number) =>
    new NextResponse(body, { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

  try {
    // Un solo registro: ?slug=...
    const slug = params.get('slug');
    if (slug) {
      const res = await consultar(new URLSearchParams({ slug }));
      return json(await res.text(), res.status);
    }

    // Todos los registros: el CMS entrega como máximo 50 por consulta, así que
    // pedimos página por página (usando nextOffset) y juntamos todo.
    const todos: unknown[] = [];
    let offset = 0;
    for (let pagina = 0; pagina < 20; pagina++) {
      const res = await consultar(new URLSearchParams({ limit: '50', offset: String(offset) }));
      const body = await res.text();
      if (!res.ok) return json(body, res.status);
      const data = JSON.parse(body) as { data?: unknown[]; nextOffset?: number | null };
      todos.push(...(data.data ?? []));
      if (typeof data.nextOffset !== 'number') break;
      offset = data.nextOffset;
    }
    return NextResponse.json({ data: todos, nextOffset: null });
  } catch {
    return NextResponse.json({ error: 'No se pudo conectar con el CMS' }, { status: 502 });
  }
}

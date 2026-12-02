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

  const query = new URLSearchParams();
  const slug = params.get('slug');
  if (slug) query.set('slug', slug);
  else {
    query.set('limit', params.get('limit') ?? '100');
    query.set('offset', params.get('offset') ?? '0');
  }

  const url = `${CMS_API_URL.replace(/\/$/, '')}/api/v1/${encodeURIComponent(CMS_PROJECT_ID)}/${encodeURIComponent(collection)}?${query}`;
  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${CMS_API_KEY}`, Accept: 'application/json' },
      cache: 'no-store',
    });
    return new NextResponse(await res.text(), {
      status: res.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  } catch {
    return NextResponse.json({ error: 'No se pudo conectar con el CMS' }, { status: 502 });
  }
}

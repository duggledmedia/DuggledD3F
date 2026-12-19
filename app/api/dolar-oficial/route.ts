import { parseAmbito } from '@/lib/ambito';

export const dynamic = 'force-dynamic';
const endpoint = 'https://mercados.ambito.com/dolar/oficial/variacion';

export async function GET() {
  try {
    const response = await fetch(endpoint, {
      cache: 'no-store',
      headers: { Accept: 'application/json', 'User-Agent': 'Duggled/1.0 (+https://www.duggled.com.ar/)', 'Accept-Language': 'es-AR,es;q=0.9' },
      signal: AbortSignal.timeout(6500),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' ' + response.headers.get('content-type') + ' ' + response.headers.get('access-control-allow-origin') + ' ' + (await response.text()).match(/<title[^>]*>([^<]{1,100})/i)?.[1]);
    const rate = parseAmbito(await response.json());
    if (!rate) throw new Error('Formato no reconocido');
    return Response.json(rate, { headers: {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=30',
    } });
  } catch (error) {
    console.warn('Cotización de Ámbito no disponible', error instanceof Error ? error.message : 'Error de lectura');
    return Response.json({ error: 'Cotización no disponible' }, {
      status: 503, headers: { 'Cache-Control': 'no-store' },
    });
  }
}

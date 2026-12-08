// Runs in front of the website on Cloudflare. Only POST /visit comes here; every other address is served from ./dist.
// Cloudflare tells the Worker which country the visitor is in. We pass that country (nothing else) on to the API.
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|telegram|whatsapp|headless|lighthouse/i;

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname !== '/visit') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });

    const country = request.cf?.country || request.headers.get('CF-IPCountry') || 'ZZ';
    const robot = BOTS.test(request.headers.get('User-Agent') || '');
    if (!robot && env.API_URL && env.VISIT_INGEST_KEY) {
      ctx.waitUntil(
        fetch(`${env.API_URL.replace(/\/$/, '')}/api/public/visit/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Visit-Key': env.VISIT_INGEST_KEY },
          body: JSON.stringify({ country }),
        }).catch(() => {}),
      );
    }
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  },
};

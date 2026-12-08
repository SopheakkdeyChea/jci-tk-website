// Runs in front of the website on Cloudflare. Only /visit comes here; every other address is served from ./dist.
// Cloudflare tells the Worker which country the visitor is in. We pass that country (nothing else) on to the API.
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|telegram|whatsapp|headless|lighthouse/i;

/** Sends one visit to the API. Resolves to the API's HTTP status, or a word saying why it could not be sent. */
async function forward(env, country) {
  if (!env.API_URL) return 'API_URL is missing in the Worker';
  if (!env.VISIT_INGEST_KEY) return 'VISIT_INGEST_KEY secret is missing in the Worker';
  try {
    const response = await fetch(`${env.API_URL.replace(/\/$/, '')}/api/public/visit/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Visit-Key': env.VISIT_INGEST_KEY },
      body: JSON.stringify({ country }),
    });
    return response.status;
  } catch (error) {
    return `could not reach the API (${error.message})`;
  }
}

const explain = (result) => {
  if (result === 204) return 'Working: the visit was saved.';
  if (result === 403) return 'The API refused the key: the text on Render and on Cloudflare is not the same.';
  if (typeof result === 'number') return `The API answered ${result}. If this is 404, the API has not deployed the latest update yet.`;
  return result;
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/visit') return env.ASSETS.fetch(request);
    const country = request.cf?.country || request.headers.get('CF-IPCountry') || 'ZZ';

    // Open /visit?test=1 in a browser to see whether counting works. It counts one visit from you.
    if (request.method === 'GET' && url.searchParams.get('test') === '1') {
      const result = await forward(env, country);
      return Response.json({ your_country: country, api_answer: result, meaning: explain(result) }, { headers: { 'Cache-Control': 'no-store' } });
    }
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });

    if (BOTS.test(request.headers.get('User-Agent') || '')) return new Response(null, { status: 204 });
    const sending = forward(env, country);
    ctx.waitUntil(sending); // keeps going even if the visitor closes the page; a slow API start-up can take a while
    const result = await sending;
    return new Response(null, { status: result === 204 ? 204 : 202, headers: { 'Cache-Control': 'no-store', 'X-Visit-Result': String(result) } });
  },
};

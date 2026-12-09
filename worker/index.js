import { PREVIEW_BOTS, previewResponse } from './preview.js';

// Runs in front of the website on Cloudflare. Only /visit, /visit/event and the pages that can be shared as a link card
// (an event, a news story, a project) come here; every other address is served straight from ./dist.
// Cloudflare tells the Worker where the visitor is and the browser says what it is. We pass on counters' worth of detail:
// no IP address, no cookie and no visitor id leave this file.
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|telegram|whatsapp|headless|lighthouse/i;

/** Phone, tablet or computer, plus browser and system, from the User-Agent text. */
export function describeDevice(ua) {
  const device = /iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'tablet'
    : /Mobi|iPhone|iPod|Android/i.test(ua) ? 'phone' : 'computer';
  const browser = /FBAN|FBAV/i.test(ua) ? 'Facebook app'
    : /Instagram/i.test(ua) ? 'Instagram app'
    : /TikTok|musical_ly|Bytedance/i.test(ua) ? 'TikTok app'
    : /Edg(e|A|iOS)?\//i.test(ua) ? 'Edge'
    : /OPR\/|Opera/i.test(ua) ? 'Opera'
    : /SamsungBrowser/i.test(ua) ? 'Samsung Internet'
    : /Firefox|FxiOS/i.test(ua) ? 'Firefox'
    : /Chrome|CriOS/i.test(ua) ? 'Chrome'
    : /Safari/i.test(ua) ? 'Safari' : 'Other';
  const os = /Windows/i.test(ua) ? 'Windows'
    : /Android/i.test(ua) ? 'Android'
    : /iPhone|iPad|iPod/i.test(ua) ? 'iOS'
    : /Mac OS X|Macintosh/i.test(ua) ? 'macOS'
    : /CrOS/i.test(ua) ? 'ChromeOS'
    : /Linux/i.test(ua) ? 'Linux' : 'Other';
  return { device, browser, os };
}

/** Posts one JSON body to the API. Resolves to the API's HTTP status, or a word saying why it could not be sent.
 *  A sleeping API (free hosting) can take a while to wake, so one slow or failed try is repeated once. */
async function forward(env, path, payload) {
  if (!env.API_URL) return 'API_URL is missing in the Worker';
  if (!env.VISIT_INGEST_KEY) return 'VISIT_INGEST_KEY secret is missing in the Worker';
  let result;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(`${env.API_URL.replace(/\/$/, '')}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Visit-Key': env.VISIT_INGEST_KEY },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });
      result = response.status;
      if (result < 500) break; // saved, or refused for a reason that trying again will not change
    } catch (error) {
      result = `could not reach the API (${error.name})`;
    }
  }
  if (result !== 204) console.warn(`Visit not saved: ${result}`); // shows under Observability, Logs in Cloudflare
  return result;
}

const explain = (result) => {
  if (result === 204) return 'Working: the visit was saved.';
  if (result === 403) return 'The API refused the key: the text on Render and on Cloudflare is not the same.';
  if (typeof result === 'number') return `The API answered ${result}. If this is 404, the API has not deployed the latest update yet.`;
  return result;
};

/** What Cloudflare and the browser's User-Agent say about this visit. */
function visitDetails(request, extra) {
  const cf = request.cf || {};
  return {
    country: cf.country || request.headers.get('CF-IPCountry') || 'ZZ',
    city: cf.city, region: cf.region, continent: cf.continent, timezone: cf.timezone, network: cf.asOrganization,
    ...describeDevice(request.headers.get('User-Agent') || ''),
    own_host: new URL(request.url).hostname,
    ...extra,
  };
}

const quiet = (status, result) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', 'X-Visit-Result': String(result) } });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/visit' && url.pathname !== '/visit/event') {
      // Link cards: chat apps get the page with this item's title, text and picture in its meta tags. People get the normal page.
      if (request.method === 'GET' && PREVIEW_BOTS.test(request.headers.get('User-Agent') || '')) {
        const card = await previewResponse(request, env);
        if (card) return card;
      }
      return env.ASSETS.fetch(request);
    }

    // Open /visit?test=1 in a browser to see whether counting works. It counts one visit from you.
    if (url.pathname === '/visit' && request.method === 'GET' && url.searchParams.get('test') === '1') {
      const details = visitDetails(request, { language: request.headers.get('Accept-Language') || '' });
      const result = await forward(env, '/api/public/visit/', details);
      return Response.json({ your_country: details.country, api_answer: result, meaning: explain(result), sent: details }, { headers: { 'Cache-Control': 'no-store' } });
    }
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    if (BOTS.test(request.headers.get('User-Agent') || '')) return new Response(null, { status: 204 });

    let body = {};
    try { body = await request.json(); } catch { /* an empty or odd body just means no extra details */ }
    if (typeof body !== 'object' || body === null) body = {};

    let sending;
    if (url.pathname === '/visit') {
      const { referrer, language, screen, returning } = body; // the only things the browser may add
      sending = forward(env, '/api/public/visit/', visitDetails(request, { referrer, language, screen, returning }));
    } else {
      sending = forward(env, '/api/public/visit/event/', { type: body.type, value: body.value });
    }
    ctx.waitUntil(sending); // keeps going even if the visitor closes the page; a slow API start-up can take a while
    const result = await sending;
    return quiet(result === 204 ? 204 : 202, result);
  },
};

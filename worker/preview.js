// Link previews. Facebook, Telegram, WhatsApp and similar apps read only the first HTML the server sends and never run
// JavaScript, so a shared event link would show the same generic card as the home page. For those crawlers (and only
// those: people get the normal page untouched) the Worker looks the item up in the API and writes its title, text and
// picture into the page's <meta> tags.

/** Apps that fetch a link to draw a preview card. */
export const PREVIEW_BOTS = /facebookexternalhit|facebot|twitterbot|telegrambot|whatsapp|linkedinbot|slackbot|discordbot|viber|skypeuripreview|line-poker|zalo|pinterest|embedly|iframely|redditbot|googlebot|bingbot|applebot/i;

const KINDS = { events: 'events', news: 'news', projects: 'projects' };
const FALLBACK_TITLE = 'JCI Toul Kork';

/** What the address points at: {kind, lang, id, index}, or null for any page that has no card of its own.
 *  /events/12 and /km/events/12 name an event by its id. News and projects open with ?open=N, N being the place in the list. */
export function parseTarget(url) {
  const u = new URL(url);
  const m = u.pathname.replace(/\/+$/, '').match(/^(\/km)?\/(events|news|projects)(?:\/(\d+))?$/);
  if (!m) return null;
  const [, km, kind, id] = m;
  const open = u.searchParams.get('open');
  const index = open !== null && /^\d+$/.test(open) ? Number(open) : null;
  if (kind === 'events' && id === undefined) return null; // the events list has no card of its own
  if (kind !== 'events' && index === null) return null;
  return { kind: KINDS[kind], lang: km ? 'km' : 'en', id: id === undefined ? null : Number(id), index };
}

/** Picks the row from the API's list. */
export function pickRow(target, rows) {
  if (!Array.isArray(rows)) return null;
  if (target.id !== null) return rows.find((r) => r.id === target.id) || null;
  return rows[target.index] || null;
}

const clean = (value) => String(value || '').replace(/\s+/g, ' ').trim();
const clip = (value, max) => (value.length <= max ? value : `${value.slice(0, max - 1).trimEnd()}…`);

/** The Khmer text when the page is Khmer and it has been filled in, otherwise English (the same rule the site uses). */
const say = (row, field, lang) => clean((lang === 'km' && row[`${field}_kh`]) || row[field]);

/** Cloudinary: one JPEG about 1200px wide. Every chat app can read JPEG, but not all can read WebP or AVIF. */
export function cardPicture(url, apiBase) {
  if (!url || /\.svg(\?|$)/i.test(url)) return '';
  const full = url.startsWith('/') ? `${apiBase.replace(/\/$/, '')}${url}` : url;
  return full.replace(/^(https?:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!f_|q_|w_|c_)/, '$1f_jpg,q_auto,w_1200,c_limit/');
}

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
};
const KHMER_DIGITS = '០១២៣៤៥៦៧៨៩';

/** "20 December 2026", or the Khmer wording and digits. Written by hand: the Worker's runtime has no Khmer locale. */
export function longDate(iso, lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return '';
  const digits = (n) => (lang === 'km' ? String(n).replace(/\d/g, (d) => KHMER_DIGITS[d]) : String(n));
  return `${digits(Number(m[3]))} ${MONTHS[lang][Number(m[2]) - 1]} ${digits(Number(m[1]))}`;
}

/** {title, description, image} for one row, or null when the row cannot make a card. */
export function cardFor(target, row, apiBase) {
  if (!row) return null;
  const { lang } = target;
  const title = say(row, 'title', lang);
  if (!title) return null;
  let description;
  let image;
  if (target.kind === 'events') {
    const when = longDate(row.date, lang);
    const where = say(row, 'venue', lang);
    const line = [when, where].filter(Boolean).join(' · ');
    const about = say(row, 'description', lang);
    description = about ? `${line ? `${line}. ` : ''}${about}` : line;
    image = row.image || (row.photos && row.photos[0] && row.photos[0].url) || '';
  } else if (target.kind === 'news') {
    description = say(row, 'excerpt', lang) || say(row, 'body', lang);
    image = row.image;
  } else {
    description = say(row, 'short', lang) || say(row, 'body', lang);
    image = row.image;
  }
  return { title: clip(title, 90), description: clip(description, 200), image: cardPicture(image, apiBase) };
}

/** Rewrites the site's own index.html so the meta tags describe this item. Returns a new Response. */
export function withCard(page, card, pageUrl) {
  const safe = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); // setAttribute only escapes quotes
  const set = (attr) => ({ element(el) { el.setAttribute('content', safe(attr)); } });
  let rewriter = new HTMLRewriter()
    .on('title', { element(el) { el.setInnerContent(`${card.title} | ${FALLBACK_TITLE}`); } })
    .on('meta[name="description"]', set(card.description))
    .on('meta[property="og:title"]', set(card.title))
    .on('meta[property="og:description"]', set(card.description))
    .on('meta[property="og:url"]', set(pageUrl))
    .on('meta[property="og:type"]', set('article'));
  if (card.image) {
    rewriter = rewriter
      .on('meta[property="og:image"]', set(card.image))
      .on('meta[name="twitter:image"]', set(card.image))
      .on('meta[property="og:image:width"]', { element(el) { el.remove(); } })
      .on('meta[property="og:image:height"]', { element(el) { el.remove(); } });
  }
  const out = rewriter.transform(page);
  const headers = new Headers(out.headers);
  headers.set('Cache-Control', 'public, max-age=300'); // a corrected title shows up in chat apps within minutes
  return new Response(out.body, { status: 200, headers });
}

/** The whole job. Resolves to a Response, or null to say "serve the ordinary page". Never throws: a preview is a nicety. */
export async function previewResponse(request, env) {
  const target = parseTarget(request.url);
  if (!target || !env.API_URL) return null;
  const apiBase = env.API_URL.replace(/\/$/, '');
  try {
    const answer = await fetch(`${apiBase}/api/public/${target.kind}/`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000), // a sleeping API must not hold the chat app's request
      cf: { cacheTtl: 300, cacheEverything: true },
    });
    if (!answer.ok) return null;
    const card = cardFor(target, pickRow(target, await answer.json()), apiBase);
    if (!card) return null;
    const home = await env.ASSETS.fetch(new Request(new URL('/', request.url), { headers: request.headers }));
    if (!home.ok) return null;
    const here = new URL(request.url);
    return withCard(home, card, `${here.origin}${here.pathname}${here.search}`);
  } catch (error) {
    console.warn(`Preview not made: ${error && error.name}`);
    return null;
  }
}

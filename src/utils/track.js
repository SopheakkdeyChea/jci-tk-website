// Anonymous visit statistics. Nothing personal is sent: no name, no id, no address. The website's own Cloudflare Worker
// (worker/index.js) adds the place and the kind of device; this file adds what only the browser knows.
// Runs on the real site only, never while developing.

const live = () => import.meta.env.PROD;

/** The address without the /km prefix, so the English and Khmer pages are counted together. */
export const plainPath = (pathname) => (pathname === '/km' ? '/' : pathname.startsWith('/km/') ? pathname.slice(3) : pathname);

function send(path, body) {
  if (!live()) return;
  try {
    const json = JSON.stringify(body);
    // sendBeacon keeps working while the page is closing; fetch with keepalive is the fallback
    if (navigator.sendBeacon?.(path, new Blob([json], { type: 'application/json' }))) return;
    fetch(path, { method: 'POST', body: json, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
  } catch { /* blocked: skip counting */ }
}

const screenSize = () => {
  const w = window.innerWidth;
  return w < 400 ? '0-399' : w < 768 ? '400-767' : w < 1200 ? '768-1199' : '1200+';
};

function hostOf(url) {
  try { return new URL(url).hostname; } catch { return ''; }
}

/** Once per browser session: where from, language, screen size, new or returning. */
export function trackVisit() {
  if (!live()) return;
  try {
    if (sessionStorage.getItem('jci-visit')) return;
    sessionStorage.setItem('jci-visit', '1');
  } catch { return; }
  let returning;
  try {
    returning = localStorage.getItem('jci-seen') === '1';
    localStorage.setItem('jci-seen', '1');
  } catch { /* storage blocked: new or returning stays unknown */ }
  send('/visit', {
    referrer: hostOf(document.referrer),
    language: navigator.language || '',
    screen: screenSize(),
    ...(returning === undefined ? {} : { returning }),
  });
}

export const trackPage = (pathname) => send('/visit/event', { type: 'page', value: plainPath(pathname) });
export const trackClick = (name) => send('/visit/event', { type: 'click', value: name });

/** What a click on a link counts as, or '' when it is not worth counting. */
export function clickName(anchor) {
  const href = anchor.getAttribute('href') || '';
  if (href.startsWith('tel:')) return 'phone';
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('/')) {
    const path = plainPath(href.split(/[?#]/)[0]).replace(/\/$/, '');
    return path === '/join' ? 'become-member' : path === '/sponsor' ? 'become-sponsor' : '';
  }
  const host = hostOf(anchor.href);
  if (!host || host === location.hostname) return '';
  const social = [['facebook.com', 'facebook'], ['instagram.com', 'instagram'], ['youtube.com', 'youtube'], ['youtu.be', 'youtube'],
    ['tiktok.com', 'tiktok'], ['t.me', 'telegram'], ['telegram.me', 'telegram']];
  const found = social.find(([domain]) => host === domain || host.endsWith(`.${domain}`));
  return found ? found[1] : 'other-link';
}

/** Counts one click on a link, for the buttons and links that matter. */
export function trackLinkClick(event) {
  const anchor = event.target.closest?.('a[href]');
  const name = anchor && clickName(anchor);
  if (name) trackClick(name);
}

/** How long the page was in view until the visitor first left it (switched tab, closed it, went to another app). Once per session. */
export function trackTimeOnSite() {
  if (!live()) return () => {};
  try { if (sessionStorage.getItem('jci-time')) return () => {}; } catch { return () => {}; }
  let shown = document.visibilityState === 'visible' ? performance.now() : null;
  let seen = 0;
  const leave = () => {
    if (shown !== null) { seen += performance.now() - shown; shown = null; }
    if (seen < 3000) return; // a flick away is not the end of the visit
    try { sessionStorage.setItem('jci-time', '1'); } catch { /* ignore */ }
    send('/visit/event', { type: 'time', value: Math.round(seen / 1000) });
    stop();
  };
  const onVisibility = () => {
    if (document.visibilityState === 'hidden') leave();
    else shown = performance.now();
  };
  const stop = () => {
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', leave);
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', leave);
  return stop;
}

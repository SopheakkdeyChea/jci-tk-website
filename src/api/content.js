// Single place where pages get their content.
// With VITE_API_URL set, content comes from the Django API (what is saved in the admin).
// Without it, or when the API cannot be reached and nothing was saved from an earlier visit, the built-in copy in src/data is shown.
import eventsEn from '../data/en/events.json';
import eventsKm from '../data/km/events.json';
import projectsEn from '../data/en/projects.json';
import projectsKm from '../data/km/projects.json';
import newsEn from '../data/en/news.json';
import newsKm from '../data/km/news.json';
import boardEn from '../data/en/board.json';
import boardKm from '../data/km/board.json';
import homeBoardEn from '../data/en/homeBoard.json';
import homeBoardKm from '../data/km/homeBoard.json';
import registerEn from '../data/en/registerEvents.json';
import registerKm from '../data/km/registerEvents.json';
import { CONTACT, SOCIAL_LINKS } from '../config';
import { toLocalDigits } from '../utils/digits';

const BASE = import.meta.env.VITE_API_URL;
// Render's free plan can need up to a minute to wake up, so give it time instead of showing the built-in copy.
const ATTEMPT_MS = 30000;
const CACHE_KEY = 'jci-content-v1';

const valid = (data) => data && Array.isArray(data.events) && Array.isArray(data.board);

/** What the last visit loaded (public content only), or null. */
function readCache() {
  try {
    const data = JSON.parse(localStorage.getItem(CACHE_KEY));
    return valid(data) ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* private mode or full: skip */ }
}

async function fetchOnce() {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), ATTEMPT_MS);
  try {
    const response = await fetch(`${BASE.replace(/\/$/, '')}/api/public/content/`, { signal: abort.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!valid(data)) throw new Error('Unexpected response');
    return data;
  } finally {
    clearTimeout(timer);
  }
}

/** Two tries, so a server that is still waking up gets a second chance. Null when both fail. */
async function fetchFresh() {
  let failure;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const data = await fetchOnce();
      writeCache(data);
      return data;
    } catch (error) {
      failure = error;
    }
  }
  console.warn('The API could not be read.', failure);
  return null;
}

/**
 * What the admin has published.
 * `first` is what to show now: the copy from the last visit when there is one (the page opens at once even if the
 * server is asleep), otherwise the API answer. `fresh` is the newer answer to swap in, when `first` came from the copy.
 * A null answer means the built-in copy is used (no API address, or nothing could be read and nothing was saved).
 */
export function loadContent() {
  if (!BASE) return { first: Promise.resolve(null), fresh: null };
  const cached = readCache();
  const fresh = fetchFresh();
  return cached ? { first: Promise.resolve(cached), fresh } : { first: fresh, fresh: null };
}

/* ---------- wording the API does not send ---------- */

const MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  km: ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'],
};

const EVENT_LABELS = {
  en: { training: 'Training', members: 'Members', community: 'Community', business: 'Business', international: 'International' },
  km: { training: 'ការបណ្ដុះបណ្ដាល', members: 'សមាជិក', community: 'សហគមន៍', business: 'ធុរកិច្ច', international: 'អន្តរជាតិ' },
};

const PROJECT_LABELS = {
  en: { training: 'Individual Development', community: 'Community Impact', business: 'Business', international: 'International' },
  km: { training: 'ការអភិវឌ្ឍបុគ្គល', community: 'ផលប៉ះពាល់សហគមន៍', business: 'ធុរកិច្ច', international: 'អន្តរជាតិ' },
};

const PROJECT_STATUS_KM = { Planned: 'គ្រោងទុក', Ongoing: 'កំពុងដំណើរការ', Completed: 'បានបញ្ចប់' };

export const BOARD_GROUPS = ['Executive officers', 'Vice Presidents', 'Advisors and committee', 'Directors'];

const GROUPS_KM = {
  'Executive officers': 'មន្ត្រីប្រតិបត្តិ',
  'Vice Presidents': 'អនុប្រធាន',
  'Advisors and committee': 'ទីប្រឹក្សា និងគណៈកម្មការ',
  Directors: 'នាយក',
};

/** The Khmer text on Khmer pages when it has been filled in, otherwise the English one. */
const text = (row, field, lang) => (lang === 'km' && row[`${field}_kh`]) || row[field] || '';

const dateParts = (iso) => iso.split('-').map(Number);

function longDate(iso, lang) {
  const [y, m, d] = dateParts(iso);
  return lang === 'km'
    ? `ថ្ងៃទី${toLocalDigits(d, lang)} ខែ${MONTHS.km[m - 1]} ឆ្នាំ${toLocalDigits(y, lang)}`
    : `${d} ${MONTHS.en[m - 1]} ${y}`;
}

function shortDate(iso) {
  const [y, m, d] = dateParts(iso);
  return `${toLocalDigits(d, 'km')} ${MONTHS.km[m - 1]} ${toLocalDigits(y, 'km')}`;
}

function clockTime(time, lang) {
  const [h, min] = time.split(':').map(Number);
  const h12 = h % 12 || 12;
  const mm = String(min).padStart(2, '0');
  if (lang !== 'km') return `${h12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
  const period = h < 12 ? 'ព្រឹក' : h < 17 ? 'រសៀល' : 'ល្ងាច';
  return `ម៉ោង ${toLocalDigits(`${h12}`, lang)}៖${toLocalDigits(mm, lang)} ${period}`;
}

/* ---------- API rows → the shapes the pages draw ---------- */

/* "$25" or "$25.50"; Khmer reads "២៥ ដុល្លារ". Free (no price) is "Free" / "ឥតគិតថ្លៃ". */
function priceText(price, lang) {
  const n = Number(price);
  if (!(n > 0)) return lang === 'km' ? 'ឥតគិតថ្លៃ' : 'Free';
  const shown = Number.isInteger(n) ? String(n) : n.toFixed(2);
  return lang === 'km' ? `${toLocalDigits(shown, 'km')} ដុល្លារ` : `$${shown}`;
}

const PRICE_WORDS = {
  en: { 'JCI member': 'JCI member', Student: 'Student' },
  km: { 'JCI member': 'សមាជិក JCI', Student: 'និស្សិត' },
};

/** What each kind of visitor pays. An empty member or student price means the normal ticket price. */
function eventPrices(row, lang) {
  if (row.ticket_price === undefined) return { price: '', paid: false, byType: {}, paidBy: {}, discountNote: '' };
  const base = row.ticket_price;
  const own = { 'JCI member': row.member_price ?? base, Student: row.student_price ?? base };
  const byType = { Guest: priceText(base, lang) };
  const paidBy = { Guest: Number(base) > 0 };
  const notes = [];
  for (const [type, value] of Object.entries(own)) {
    byType[type] = priceText(value, lang);
    paidBy[type] = Number(value) > 0;
    if (Number(value || 0) !== Number(base || 0)) notes.push(`${PRICE_WORDS[lang][type]} ${byType[type]}`);
  }
  return {
    price: byType.Guest,
    paid: [base, ...Object.values(own)].some((v) => Number(v) > 0),
    byType,
    paidBy,
    discountNote: notes.join(' · '),
  };
}

function eventItem(row, lang) {
  const [, m, d] = dateParts(row.date);
  const cat = row.category.toLowerCase();
  const when = [longDate(row.date, lang), row.time && clockTime(row.time, lang)].filter(Boolean);
  const venue = text(row, 'venue', lang);
  return {
    id: row.id,
    cat,
    label: EVENT_LABELS[lang][cat] || row.category,
    d: toLocalDigits(String(d).padStart(2, '0'), lang),
    m: lang === 'km' ? MONTHS.km[m - 1] : MONTHS.en[m - 1].slice(0, 3).toUpperCase(),
    title: text(row, 'title', lang),
    meta: [when.join(lang === 'km' ? ' ' : ', '), venue].filter(Boolean).join(' · '),
    when: when.join(lang === 'km' ? ' ' : ', '),
    date: row.date,
    time: row.time || '',
    venue,
    about: text(row, 'description', lang),
    mapUrl: row.map_url || '',
    video: row.video_url || '',
    ...eventPrices(row, lang),
    spotsLeft: typeof row.spots_left === 'number' ? row.spots_left : null,
    photos: Array.isArray(row.photos) ? row.photos : [],
    image: row.image || '',
    url: row.link,
    hasUrl: Boolean(row.link),
    noUrl: !row.link,
    sample: row.sample,
    full: row.full,
  };
}

function projectCategory(area) {
  const value = area.toLowerCase();
  if (value.includes('individual') || value.includes('training')) return 'training';
  if (value.includes('business')) return 'business';
  if (value.includes('international')) return 'international';
  return 'community';
}

function projectItem(row, lang) {
  const cat = projectCategory(row.area);
  const status = row.status === 'Not set' ? '—' : row.status;
  return {
    id: row.id,
    cat,
    label: PROJECT_LABELS[lang][cat],
    title: text(row, 'title', lang),
    short: text(row, 'short', lang),
    body: text(row, 'body', lang),
    status: (lang === 'km' && PROJECT_STATUS_KM[status]) || status,
    date: text(row, 'year', lang) || '—',
    place: text(row, 'place', lang) || '—',
    video: row.video_url || '',
    url: row.link,
    hasUrl: Boolean(row.link),
    sample: row.sample,
    img: row.image || '/images/projects/green.svg',
  };
}

function newsItem(row, lang) {
  const img = row.image || '/images/projects/green.svg';
  return {
    id: row.id,
    img,
    illustration: !row.image || row.image.endsWith('.svg'),
    date: lang === 'km' ? shortDate(row.date) : longDate(row.date, lang),
    title: text(row, 'title', lang),
    excerpt: text(row, 'excerpt', lang),
    paragraphs: text(row, 'body', lang).split(/\r?\n\s*\r?\n/).filter((p) => p.trim()),
    src: text(row, 'source', lang),
    video: row.video_url || '',
    url: row.link,
  };
}

function boardPerson(row, lang) {
  return {
    id: row.id,
    year: row.year,
    group: row.group,
    order: row.order,
    photo: row.photo || '/images/avatar.svg',
    name: text(row, 'name', lang),
    role: text(row, 'role', lang),
    // the 2023 list was published without teams
    grp: row.year === 2023 ? (lang === 'km' ? 'គណៈកម្មាធិការ ២០២៣' : '2023 board') : (lang === 'km' ? GROUPS_KM[row.group] : row.group),
    duty: text(row, 'duty', lang),
    occupation: text(row, 'occupation', lang),
    memberSince: row.member_since ? toLocalDigits(row.member_since, lang) : '',
    contact: row.contact || '',
    bio: text(row, 'bio', lang),
    term: toLocalDigits(row.year, lang),
  };
}

function bannerItem(row, lang) {
  const link = row.button_link || '';
  return {
    id: row.id,
    image: row.image,
    images: row.images && row.images.length ? row.images : [row.image],
    focus: row.focus || 'center',
    style: ['spotlight', 'rings'].includes(row.style) ? row.style : 'photo',
    title: text(row, 'title', lang),
    subtitle: text(row, 'subtitle', lang),
    button: text(row, 'button_text', lang),
    link,
    external: /^https?:\/\//i.test(link),
  };
}

function fromApi(data, lang) {
  const events = data.events.map((row) => ({ row, item: eventItem(row, lang) }));
  const upcoming = events.filter((e) => e.row.date >= data.today).map((e) => e.item);
  const past = events.filter((e) => e.row.date < data.today).map((e) => e.item).reverse();

  // by group, then by the "order" number set in the admin
  const people = data.board
    .map((row) => boardPerson(row, lang))
    .sort((a, b) => BOARD_GROUPS.indexOf(a.group) - BOARD_GROUPS.indexOf(b.group) || a.order - b.order || a.id - b.id);
  const years = [...data.board_years].sort((a, b) => b - a);
  const latestYear = years.find((y) => people.some((p) => p.year === y)) ?? years[0] ?? new Date().getFullYear();

  const messages = Object.fromEntries(data.president_messages.map((m) => {
    const km = lang === 'km';
    return [m.year, {
      personId: m.president,
      head: (km && m.head_kh) || m.head_en,
      body: (km && m.body_kh) || m.body_en,
    }];
  }));

  const settings = data.settings;
  const about = data.about ? aboutItem(data.about, lang) : null;
  return {
    about,
    membership: settings.membership || null, // yearly fee and student fee for the join form
    visitors: data.visitors || null, // flags for the footer; null while switched off in the admin
    events: { upcoming, past },
    registerEvents: upcoming,
    banners: (data.banners || []).map((row) => bannerItem(row, lang)),
    projects: data.projects.map((row) => projectItem(row, lang)),
    news: data.news.map((row) => newsItem(row, lang)),
    board: { years: years.length ? years : [latestYear], latestYear, people, messages },
    homeBoard: people.filter((p) => p.year === latestYear),
    sponsors: data.sponsors.map((s) => ({ name: s.name, tier: s.tier, logo: s.logo })),
    stories: (data.stories || []).map((s) => ({
      id: s.id, name: text(s, 'name', lang), detail: text(s, 'detail', lang), quote: text(s, 'quote', lang), photo: s.photo || '',
    })),
    stats: {
      members: settings.stat_members,
      projects: settings.stat_projects,
      events: settings.stat_events,
      partners: settings.stat_partners,
    },
    contact: { address: settings.address, phone: settings.phone, email: settings.email },
    social: {
      Facebook: settings.facebook,
      Instagram: settings.instagram,
      YouTube: settings.youtube,
      TikTok: settings.tiktok,
      Telegram: settings.telegram,
    },
  };
}

/** The About page as saved in the admin. A blank value means "use the built-in wording". */
function aboutItem(row, lang) {
  const km = lang === 'km';
  const pick = (key) => (km ? row[`${key}_kh`] : row[key]) || '';
  return {
    intro: pick('intro'),
    photo: row.team_photo || '',
    video: row.video_url || '',
    vision: pick('vision'),
    mission: pick('mission'),
    items: [1, 2, 3, 4].map((n) => ({ title: pick(`item${n}_title`), text: pick(`item${n}_text`) })),
    milestones: (row.milestones || []).map((m) => ({ label: (km && m.label_kh) || m.label, text: (km && m.text_kh) || m.text })),
  };
}

/* ---------- built-in copy, in the same shapes ---------- */

// Positions in board.json, by group, in display order.
const STATIC_BOARD = {
  2026: [[0, 1, 3, 2, 4, 9], [5, 6, 7, 8], [10, 11, 12], [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]],
  2023: [[26, 27, 28, 29, 30, 31, 32, 33, 34, 35]],
};

const STATIC_SPONSORS = [
  ['Khmer Enterprise', 'National Partner', 'khmer-enterprise'],
  ['CAM-Paint', 'Main Sponsor', 'cam-paint'],
  ['Sambath Printing', 'In-Kind Sponsor', 'sambath-printing'],
  ['Aspiring Consultancy and Training', 'In-Kind Sponsor', 'aspiring'],
  ['Amazon Media', 'In-Kind Sponsor', 'amazon-media'],
  ['Oudong Express', 'In-Kind Sponsor', 'oudong-express'],
].map(([name, tier, file]) => ({ name, tier, logo: `/images/sponsors/${file}.png` }));

function builtIn(lang) {
  const km = lang === 'km';
  const board = km ? boardKm : boardEn;
  const people = Object.entries(STATIC_BOARD).flatMap(([year, groups]) =>
    groups.flatMap((ids, group) => ids.map((i) => ({ ...board[i], id: i, year: Number(year), group: BOARD_GROUPS[group] }))),
  );
  return {
    events: km ? eventsKm : eventsEn,
    registerEvents: (km ? registerKm : registerEn).map((e) => ({ ...e, sample: true })),
    banners: [],
    projects: km ? projectsKm : projectsEn,
    news: (km ? newsKm : newsEn).map((n) => ({ ...n, illustration: true, paragraphs: [n.p1, n.p2].filter(Boolean) })),
    board: { years: [2026, 2025, 2024, 2023, 2022, 2021, 2020], latestYear: 2026, people, messages: {} },
    homeBoard: km ? homeBoardKm : homeBoardEn,
    sponsors: STATIC_SPONSORS,
    stories: [],
    about: null, // the About page keeps its built-in wording
    stats: null, // the home page keeps its designed wording
    contact: CONTACT,
    social: SOCIAL_LINKS,
  };
}

export const buildContent = (data, lang) => (data ? fromApi(data, lang) : builtIn(lang));

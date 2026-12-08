import { useEffect, useState } from 'react';
import { useContent } from '../context/ContentContext';
import { useSite } from '../context/SiteContext';

const person = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

/** Short quotes from members, written in the admin. Draws nothing until at least one is shown. */
function Card({ s }) {
  return (
    <figure className="storycard">
      <svg width="32" height="24" viewBox="0 0 32 24" fill="#FFC53D" aria-hidden="true"><path d="M0 24V13C0 5.5 4 1 11 0l1 3.5C8.5 4.5 7 6.5 7 9h5v15H0zm18 0V13c0-7.5 4-12 11-13l1 3.5c-3.5 1-5 3-5 5.5h5v15H18z" /></svg>
      <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.8, color: 'var(--text)' }}>{s.quote}</blockquote>
      <figcaption style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 'auto' }}>
        <span className="storyphoto">
          {s.photo ? <img src={s.photo} alt="" width="56" height="56" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : person}
        </span>
        <span>
          <span style={{ display: 'block', fontWeight: 800, lineHeight: 1.5, color: 'var(--text)' }}>{s.name}</span>
          {s.detail && <span style={{ display: 'block', fontSize: 14, lineHeight: 1.6, color: 'var(--muted)' }}>{s.detail}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

const LABELS = {
  en: { prev: 'Previous stories', next: 'Next stories', page: 'Show stories', of: 'of' },
  km: { prev: 'រឿងមុន', next: 'រឿងបន្ទាប់', page: 'បង្ហាញរឿង', of: 'ក្នុងចំណោម' },
};
const EVERY = 5000;

/** How many cards fit in a row: three on a wide screen, one on a phone or small tablet. */
function useCardsPerPage() {
  const query = '(min-width: 900px)';
  const [wide, setWide] = useState(() => (typeof window === 'undefined' ? true : window.matchMedia(query).matches));
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setWide(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return wide ? 3 : 1;
}

/** Pages of cards that slide in every few seconds, with arrows and dots. Stops on hover or focus, and stays still when the device asks for less motion. */
function Slider({ stories, title, lang }) {
  const t = LABELS[lang] || LABELS.en;
  const per = useCardsPerPage();
  const pages = Math.ceil(stories.length / per);
  const [page, setPage] = useState(0);
  const [held, setHeld] = useState(false);
  const current = Math.min(page, pages - 1);
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (held || still) return undefined;
    const timer = setInterval(() => setPage((p) => (Math.min(p, pages - 1) + 1) % pages), EVERY);
    return () => clearInterval(timer);
  }, [held, still, pages, current]);

  const go = (n) => setPage((n + pages) % pages);

  return (
    <div className="slider" role="group" aria-roledescription="carousel" aria-label={title}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
      onTouchStart={() => setHeld(true)} onTouchEnd={() => setTimeout(() => setHeld(false), 8000)}>
      <div className="slider-view">
        <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
          {Array.from({ length: pages }, (_, n) => (
            <div key={n} className={`slider-page per-${per}`} role="group" aria-roledescription="slide"
              aria-label={`${n + 1} ${t.of} ${pages}`} inert={n !== current}>
              {stories.slice(n * per, n * per + per).map((s) => <Card key={s.id} s={s} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="slider-nav">
        <button type="button" className="slider-arrow" onClick={() => go(current - 1)} aria-label={t.prev}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="slider-dots">
          {Array.from({ length: pages }, (_, n) => (
            <button key={n} type="button" className={n === current ? 'on' : ''} onClick={() => go(n)}
              aria-label={`${t.page} ${n + 1} ${t.of} ${pages}`} aria-current={n === current ? 'true' : undefined} />
          ))}
        </div>
        <button type="button" className="slider-arrow" onClick={() => go(current + 1)} aria-label={t.next}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}

/**
 * Short quotes from members, written in the admin. Draws nothing until at least one is shown.
 * Up to three sit in a grid; with more they slide in as pages of three (one on a phone).
 */
export default function MemberStories({ title }) {
  const { stories } = useContent();
  const { lang } = useSite();
  if (!stories.length) return null;
  return (
    <section className="plain" aria-label={title} style={{ padding: '32px 24px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <h2 className="section-title" style={{ marginBottom: 24 }}>{title}</h2>
        {stories.length > 3 ? <Slider stories={stories} title={title} lang={lang} /> : <div className="qgrid">{stories.map((s) => <Card key={s.id} s={s} />)}</div>}
      </div>
    </section>
  );
}

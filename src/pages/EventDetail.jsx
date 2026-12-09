import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import YouTubeVideo from '../components/YouTubeVideo';
import Lightbox from '../components/Lightbox';
import { srcSet } from '../utils/images';
import { useContent } from '../context/ContentContext';
import { useSite } from '../context/SiteContext';
import en from '../i18n/en/events.json';
import km from '../i18n/km/events.json';

/** One event on its own page: the title, when and where, what it is about, and its photos. */
export default function EventDetail() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { id } = useParams();
  const { events } = useContent();
  const [viewing, setViewing] = useState(null); // index of the photo open in the viewer
  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  const upcoming = events.upcoming.some((e) => String(e.id) === id);
  const ev = [...events.upcoming, ...events.past].find((e) => String(e.id) === id);
  if (!ev) return <Navigate to={to('/events')} replace />;

  return (
    <main style={{ padding: '28px 24px 32px' }}>
      <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Link to={to('/events')} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', minHeight: 44, fontWeight: 700, gap: 8 }}><span aria-hidden="true" style={{ fontSize: 20, lineHeight: 1 }}>←</span>{t.allEvents}</Link>
        <h1 className="lv6" style={{ margin: 0 }}>{ev.title}</h1>
        <div style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--muted)' }}>{ev.meta}</div>
        {upcoming && ev.price && <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>{ev.price}{ev.paid ? ` ${lang === 'km' ? 'ក្នុងម្នាក់' : 'per person'}` : ''}</div>}
        {upcoming && ev.discountNote && <div style={{ fontSize: 16, color: 'var(--muted)' }}>{ev.discountNote}</div>}
        {ev.image && (
          <img src={ev.image} srcSet={srcSet(ev.image)} sizes="(min-width: 860px) 820px, 100vw" alt={ev.title} fetchPriority="high" decoding="async"
            style={{ display: 'block', width: '100%', maxHeight: 520, objectFit: 'contain', borderRadius: 16, background: 'var(--ph)' }} />
        )}
        {ev.about && (
          <p style={{ margin: '6px 0 0', fontSize: 17, lineHeight: 1.9, color: 'var(--text)', whiteSpace: 'pre-line' }}>{ev.about}</p>
        )}
        {ev.video && <YouTubeVideo url={ev.video} title={ev.title} />}
        {ev.hasUrl && (
          <a href={ev.url} target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 22px', borderRadius: 12, border: '1.5px solid var(--line)', color: 'var(--text)', fontWeight: 700, fontSize: 15 }}>{t.readTheNews}</a>
        )}
        {upcoming && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 6 }}>
            {ev.full ? (
              <span style={{ fontWeight: 700, color: '#B42318' }}>{t.full}</span>
            ) : (
              <>
                <Link to={`${to('/register')}?event=${ev.id}`} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 24px', borderRadius: 12, background: '#FFC53D', color: '#07142B', fontWeight: 800, fontSize: 15 }}>{t.register}</Link>
                {ev.spotsLeft !== null && <span style={{ fontWeight: 700, color: 'var(--muted)' }}>{ev.spotsLeft} {ev.spotsLeft === 1 ? t.spotLeft : t.spotsLeft}</span>}
              </>
            )}
          </div>
        )}
        {ev.photos.length > 0 && (
          <section aria-label={t.photos} style={{ marginTop: 10 }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 22 }}>{t.photos} ({ev.photos.length})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 10 }}>
              {ev.photos.map((p, i) => (
                <button key={i} type="button" onClick={() => setViewing(i)} aria-label={`${t.photos} ${i + 1}`}
                  style={{ padding: 0, border: 0, borderRadius: 12, overflow: 'hidden', cursor: 'pointer', background: 'var(--ph)', aspectRatio: '4 / 3' }}>
                  <img src={p.thumb} alt="" loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
      {viewing !== null && (
        <Lightbox photos={ev.photos} index={viewing} title={ev.title}
          labels={{ close: t.close, previous: t.previousPhoto, next: t.nextPhoto }}
          onIndex={setViewing} onClose={() => setViewing(null)} />
      )}
    </main>
  );
}

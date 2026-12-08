import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { downloadIcs, mapLink } from '../utils/calendar';
import { srcSet } from '../utils/images';

const pill = { padding: '4px 12px', borderRadius: 8, background: 'var(--tint)', color: 'var(--tint-text)', fontSize: 13, fontWeight: 700 };

/** One event in full: picture, what it is about, the details, and its photos. Opens from a card on the Events page. */
export default function EventDetails({ event: ev, upcoming, t, registerTo, onPhoto, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const lock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = lock; opener?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const map = mapLink(ev.mapUrl, ev.venue);
  const action = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 22px', borderRadius: 12, fontWeight: 800, fontSize: 15 };
  return (
    <div role="dialog" aria-modal="true" aria-label={ev.title} onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(4,10,24,.7)', overflowY: 'auto', padding: '24px 16px' }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: 'relative', maxWidth: 760, margin: '0 auto', background: 'var(--surface)', color: 'var(--text)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.35)' }}>
        <button ref={closeRef} type="button" aria-label={t.close} onClick={onClose}
          style={{ position: 'absolute', top: 12, right: 12, zIndex: 1, width: 44, height: 44, borderRadius: 22, border: 0, background: 'rgba(7,20,43,.7)', color: '#fff', fontSize: 20, cursor: 'pointer' }}>✕</button>
        {ev.image && <img src={ev.image} srcSet={srcSet(ev.image)} sizes="(min-width: 780px) 760px, 100vw" alt="" decoding="async" style={{ display: 'block', width: '100%', height: 'auto', background: 'var(--ph)' }} />}
        <div style={{ padding: 'clamp(20px,4vw,32px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}><span style={pill}>{ev.label}</span></div>
          <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.5 }}>{ev.title}</h2>
          <div style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--muted)' }}>{ev.meta}</div>
          {upcoming && (
            <div style={{ fontSize: 15, fontWeight: 700, color: ev.full ? '#B42318' : 'var(--muted)' }}>
              {ev.full ? t.full : ev.spotsLeft !== null && `${ev.spotsLeft} ${ev.spotsLeft === 1 ? t.spotLeft : t.spotsLeft}`}
            </div>
          )}
          {ev.about && (
            <>
              <h3 style={{ margin: '6px 0 0', fontSize: 18 }}>{t.aboutThisEvent}</h3>
              <p style={{ margin: 0, lineHeight: 1.9, color: 'var(--muted)', fontSize: 16, whiteSpace: 'pre-line' }}>{ev.about}</p>
            </>
          )}
          {ev.photos.length > 0 && (
            <>
              <h3 style={{ margin: '6px 0 0', fontSize: 18 }}>{t.photos} ({ev.photos.length})</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(110px,1fr))', gap: 8 }}>
                {ev.photos.map((p, i) => (
                  <button key={i} type="button" onClick={() => onPhoto(i)} aria-label={`${t.photos} ${i + 1}`}
                    style={{ padding: 0, border: 0, borderRadius: 10, overflow: 'hidden', cursor: 'pointer', background: 'var(--ph)', aspectRatio: '4 / 3' }}>
                    <img src={p.thumb} alt="" loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 8 }}>
            {upcoming && !ev.full && <Link to={registerTo} style={{ ...action, background: '#FFC53D', color: '#07142B' }}>{t.register}</Link>}
            {ev.hasUrl && <a href={ev.url} target="_blank" rel="noopener noreferrer" style={{ ...action, border: '1.5px solid var(--line)', color: 'var(--text)' }}>{t.readTheNews}</a>}
            {upcoming && <button type="button" className="textlink" onClick={() => downloadIcs(ev)}>{t.addToCalendar}</button>}
            {map && <a className="textlink" href={map} target="_blank" rel="noopener noreferrer">{t.map}</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

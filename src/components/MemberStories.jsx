import { useContent } from '../context/ContentContext';

const person = (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

/** Short quotes from members, written in the admin. Draws nothing until at least one is shown. */
function Card({ s, hidden }) {
  return (
    <figure className="storycard" aria-hidden={hidden || undefined}>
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

/**
 * Short quotes from members, written in the admin. Draws nothing until at least one is shown.
 * Up to three sit in a grid. With more, the cards drift sideways in a loop that pauses on hover, focus or touch;
 * for people who ask their device for less motion it becomes a row they scroll themselves.
 */
export default function MemberStories({ title }) {
  const { stories } = useContent();
  if (!stories.length) return null;
  const moving = stories.length > 3;
  return (
    <section aria-label={title} style={{ padding: '32px 24px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        <h2 className="section-title" style={{ marginBottom: 24 }}>{title}</h2>
        {moving ? (
          <div className="marquee" tabIndex={0} role="group" aria-label={title}>
            <div className="marquee-track" style={{ '--marquee-time': `${stories.length * 8}s` }}>
              {stories.map((s) => <Card key={s.id} s={s} />)}
              {stories.map((s) => <Card key={`copy-${s.id}`} s={s} hidden />)}
            </div>
          </div>
        ) : (
          <div className="qgrid">{stories.map((s) => <Card key={s.id} s={s} />)}</div>
        )}
      </div>
    </section>
  );
}

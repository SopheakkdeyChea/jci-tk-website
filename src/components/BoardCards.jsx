export default function BoardCards({ people, onOpen, label }) {
  return people.map((person) => {
    const { id } = person;
    return (
      <article key={id} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
        <button type="button" onClick={() => onOpen(id)} aria-label={`${label}: ${person.name}`}
          style={{ display: 'block', width: '100%', padding: 0, border: 0, background: 'none', font: 'inherit', color: 'inherit', cursor: 'pointer', textAlign: 'center' }}>
          <img src={person.photo} alt={person.name} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', aspectRatio: '3/4', objectFit: 'cover', objectPosition: 'top' }} />
          <span style={{ display: 'block', padding: '12px 12px 14px', textAlign: 'center' }}>
            <span style={{ display: 'block', fontWeight: 800, fontSize: 15, lineHeight: 1.5, color: 'var(--text)' }}>{person.name}</span>
            <span style={{ display: 'block', fontSize: 13, lineHeight: 1.6, color: 'var(--muted)' }}>{person.role}</span>
          </span>
        </button>
      </article>
    );
  });
}

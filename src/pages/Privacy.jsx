import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useSite } from '../context/SiteContext';
import en from '../i18n/en/privacy.json';
import km from '../i18n/km/privacy.json';

export default function Privacy() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { contact } = useContent();
  const section = (title, body) => (
    <section style={{ padding: '20px 0', borderTop: '1px solid var(--line)' }}>
      <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.6, color: 'var(--text)' }}>{title}</h2>
      <p style={{ margin: '6px 0 0', lineHeight: 1.9, color: 'var(--muted)', fontSize: 17 }}>{body}</p>
    </section>
  );
  return (
    <main style={{ padding: '28px 24px 32px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Link to={to('/')} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', minHeight: 44, fontWeight: 700 }}>{t.home}</Link>
        <h1 className="lv6">{t.title}</h1>
        <p style={{ margin: '0 0 12px', fontSize: 18, lineHeight: 1.8, color: 'var(--muted)' }}>{t.intro}</p>
        {section(t.formsTitle, t.formsText)}
        {section(t.statsTitle, t.statsText)}
        {section(t.choicesTitle, <>{t.choicesText} <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>)}
      </div>
    </main>
  );
}

import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useSite } from '../context/SiteContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import en from '../i18n/en/contact.json';
import km from '../i18n/km/contact.json';

const label = { fontSize: 13, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.04em' };

/** How to reach the chapter, and a message form. A sent message alerts the chapter's Telegram group. */
export default function Contact() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { contact, social } = useContent();
  const { editing, sent, preview, error, sending, send, reset } = useFormSubmit('contact');
  const links = Object.entries(social).filter(([, url]) => url);

  return (
    <main style={{ padding: '28px 24px 32px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 36 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to={to('/')} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', minHeight: 44, fontWeight: 700 }}>{t.home}</Link>
          <h1 className="lv6">{t.title}</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.8, color: 'var(--muted)' }}>{t.intro}</p>
        </div>
        <div className="formwrap">
          <div style={{ flex: '2 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 22 }}>
            <h2 style={{ margin: 0, fontSize: 24, lineHeight: 1.5, color: 'var(--text)' }}>{t.findUs}</h2>
            {contact.address && (
              <div><div style={label}>{t.address}</div><div style={{ lineHeight: 1.8, marginTop: 4 }}>{contact.address}</div></div>
            )}
            {contact.phone && (
              <div><div style={label}>{t.phone}</div><a href={`tel:${contact.phone.replace(/\s/g, '')}`} style={{ display: 'inline-block', lineHeight: 1.8, marginTop: 4, fontWeight: 700 }}>{contact.phone}</a></div>
            )}
            {contact.email && (
              <div><div style={label}>{t.email}</div><a href={`mailto:${contact.email}`} style={{ display: 'inline-block', lineHeight: 1.8, marginTop: 4, fontWeight: 700, overflowWrap: 'anywhere' }}>{contact.email}</a></div>
            )}
            {links.length > 0 && (
              <div>
                <div style={label}>{t.followUs}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', marginTop: 4 }}>
                  {links.map(([name, url]) => (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontWeight: 700 }}>{name}</a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div style={{ flex: '3 1 460px', minWidth: 0, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 24, padding: 'clamp(20px,3vw,32px)', boxShadow: '0 18px 50px rgba(7,20,43,.08)' }}>
            {editing && (
              <form style={{ display: 'flex', flexDirection: 'column', gap: 18 }} onSubmit={send}>
                <h2 style={{ margin: 0, fontSize: 24, lineHeight: 1.5, color: 'var(--text)' }}>{t.sendAMessage}</h2>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>{t.fieldsMarkedAreRequired}</div>
                <div className="fgrid">
                  <label className="fld half">{t.yourName}<input type="text" name="name" required maxLength={120} autoComplete="name" /></label>
                  <label className="fld half">{t.yourEmail}<input type="email" name="email" required autoComplete="email" /></label>
                  <label className="fld full">{t.phoneNumber}<input type="tel" name="phone_number" maxLength={40} autoComplete="tel" /></label>
                  <label className="fld full">{t.message}<textarea rows={6} name="message" required maxLength={3000} /></label>
                </div>
                <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.7, color: 'var(--muted)' }}>
                  <input type="checkbox" style={{ width: 20, height: 20, flex: 'none' }} name="consent" required />
                  {t.consent}
                </label>
                {error && <div role="alert" style={{ color: '#B42318', fontWeight: 700 }}>{t.sendError}</div>}
                <button type="submit" disabled={sending} style={{ minHeight: 52, border: 0, borderRadius: 12, background: '#FFC53D', color: '#07142B', font: 'inherit', fontWeight: 800, fontSize: 16, cursor: sending ? 'default' : 'pointer', opacity: sending ? 0.7 : 1 }}>
                  {sending ? t.sending : t.send}
                </button>
              </form>
            )}
            {sent && (
              <div role="status" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', padding: '48px 0' }}>
                <div style={{ fontSize: 24, lineHeight: 1.6, fontWeight: 800, color: 'var(--text)' }}>{t.thankYou}</div>
                <div style={{ color: 'var(--muted)', lineHeight: 1.7 }}>{preview ? t.previewNotice : t.weWillReply}</div>
                <button type="button" onClick={reset} style={{ minHeight: 44, padding: '0 20px', borderRadius: 12, border: '1.5px solid #1457E6', background: 'var(--surface)', color: 'var(--text)', font: 'inherit', fontWeight: 700, cursor: 'pointer' }}>{t.sendAnother}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

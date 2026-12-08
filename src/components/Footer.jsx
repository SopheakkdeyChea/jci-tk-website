import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { toLocalDigits } from '../utils/digits';
import { SOCIAL } from './socialIcons';

const TEXT = {
  en: { chapter: 'A local chapter of JCI Cambodia', contact: 'Contact', follow: 'Follow us', info: 'Information', links: ['FAQ', 'Terms & conditions', 'Privacy notice'], copy: 'Copyright © 2026 By JCI Toul Kork. All rights reserved', visited: (n) => `Visited from ${n} ${n === 1 ? 'country' : 'countries'}`, more: (n) => `+${n} more` },
  km: { chapter: 'សាខាមូលដ្ឋាននៃ JCI Cambodia', contact: 'ទំនាក់ទំនង', follow: 'តាមដានយើង', info: 'ព័ត៌មានទូទៅ', links: ['សំណួរញឹកញាប់', 'លក្ខខណ្ឌប្រើប្រាស់', 'គោលការណ៍ឯកជនភាព'], copy: 'រក្សាសិទ្ធិ © 2026 ដោយ JCI Toul Kork។ រក្សាសិទ្ធិគ្រប់យ៉ាង។', visited: (n) => `មានអ្នកចូលមើលពី ${toLocalDigits(n, 'km')} ប្រទេស`, more: (n) => `+${toLocalDigits(n, 'km')} ទៀត` },
};

const column = { fontSize: 15, lineHeight: 2.1, color: 'var(--muted)' };
const heading = { fontWeight: 800, fontSize: 17, color: 'var(--text)', marginBottom: 6 };
const plain = { color: 'inherit', textDecoration: 'none' };
const circle = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: '50%', background: '#fff', border: '1px solid var(--line)' };

function SocialIcon({ name, color, path }) {
  const url = useContent().social[name];
  const svg = <svg width="22" height="22" viewBox="0 0 24 24" fill={color} aria-hidden="true"><path d={path} /></svg>;
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} style={circle}>{svg}</a>
  ) : (
    <span role="img" aria-label={name} title={name} style={circle}>{svg}</span>
  );
}

/** The flags of the countries that visited. Shown only when the admin switches it on. */
function Visitors({ visitors, lang, t }) {
  let names = null;
  try { names = new Intl.DisplayNames([lang === 'km' ? 'km' : 'en'], { type: 'region' }); } catch { /* older browser: the code is used */ }
  const hidden = visitors.count - visitors.countries.length;
  return (
    <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid var(--line)', textAlign: 'center' }}>
      <div style={{ color: 'var(--muted)', fontSize: 14, fontWeight: 700, marginBottom: 12 }}>{t.visited(visitors.count)}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
        {visitors.countries.map((code) => {
          const name = names?.of(code) || code;
          return <img key={code} src={`/flags/world/${code.toLowerCase()}.svg`} alt={name} title={name} width="30" height="22" loading="lazy"
            style={{ borderRadius: 4, objectFit: 'cover', boxShadow: '0 0 0 1px var(--line)' }} />;
        })}
        {hidden > 0 && <span style={{ color: 'var(--muted)', fontSize: 14, fontWeight: 700 }}>{t.more(hidden)}</span>}
      </div>
    </div>
  );
}

export default function Footer() {
  const { lang, to } = useSite();
  const t = TEXT[lang];
  const { contact, visitors } = useContent();

  return (
    <>
      <footer className="sitefoot" id="contact" style={{ color: 'var(--text)', borderTop: '1px solid var(--line)', padding: '40px 24px', marginTop: 16 }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: 20 }}>
            <div style={column}>
              <img src="/images/logo.png" alt="JCI Toul Kork" style={{ display: 'block', width: 150, height: 'auto', marginBottom: 10 }} />
              {t.chapter}
            </div>
            <div style={column}>
              <div style={heading}>{t.contact}</div>
              <div style={{ lineHeight: 1.7, maxWidth: 300, marginBottom: 6 }}>{contact.address}</div>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} style={plain}>{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`} style={plain}>{contact.email}</a>
            </div>
            <div style={column}>
              <div style={heading}>{t.follow}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                {SOCIAL.map((s) => <SocialIcon key={s.name} {...s} />)}
              </div>
            </div>
            <div style={column}>
              <div style={heading}>{t.info}</div>
              {t.links.map((link, i) => (i === t.links.length - 1 ? <div key={link}><Link to={to('/privacy')} style={plain}>{link}</Link></div> : <div key={link}>{link}</div>))}
            </div>
          </div>
          {visitors && visitors.count > 0 && <Visitors visitors={visitors} lang={lang} t={t} />}
        </div>
      </footer>
      <div className="copybar" style={{ background: 'var(--surface)', borderTop: '1px solid var(--line)', color: 'var(--muted)', textAlign: 'center', padding: '20px 84px', fontSize: 16, lineHeight: '22px' }}>
        {t.copy}
      </div>
    </>
  );
}

import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { SOCIAL } from './socialIcons';

const TEXT = {
  en: { chapter: 'A local chapter of JCI Cambodia', contact: 'Contact', follow: 'Follow us', info: 'Information', links: ['FAQ', 'Terms & conditions', 'Privacy notice'], copy: 'Copyright © 2026 By JCI Toul Kork. All rights reserved' },
  km: { chapter: 'សាខាមូលដ្ឋាននៃ JCI Cambodia', contact: 'ទំនាក់ទំនង', follow: 'តាមដានយើង', info: 'ព័ត៌មានទូទៅ', links: ['សំណួរញឹកញាប់', 'លក្ខខណ្ឌប្រើប្រាស់', 'គោលការណ៍ឯកជនភាព'], copy: 'រក្សាសិទ្ធិ © 2026 ដោយ JCI Toul Kork។ រក្សាសិទ្ធិគ្រប់យ៉ាង។' },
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

export default function Footer() {
  const { lang } = useSite();
  const t = TEXT[lang];
  const { contact } = useContent();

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
              {t.links.map((link) => <div key={link}>{link}</div>)}
            </div>
          </div>
        </div>
      </footer>
      <div className="copybar" style={{ background: 'var(--surface)', borderTop: '1px solid var(--line)', color: 'var(--muted)', textAlign: 'center', padding: '20px 84px', fontSize: 16, lineHeight: '22px' }}>
        {t.copy}
      </div>
    </>
  );
}

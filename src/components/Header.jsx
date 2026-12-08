import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const NAV = [
  ['/', 'Home', 'ទំព័រដើម'],
  ['/about', 'About', 'អំពីយើង'],
  ['/events', 'Events', 'ព្រឹត្តិការណ៍'],
  ['/projects', 'Projects', 'គម្រោង'],
  ['/board', 'Board', 'គណៈកម្មាធិការ'],
  ['/news', 'News', 'ព័ត៌មាន'],
  ['/contact', 'Contact', 'ទាក់ទង'],
];

const LANGUAGES = [
  { id: 'en', label: 'EN', flag: '/flags/gb.svg' },
  { id: 'km', label: 'KH', flag: '/flags/kh.svg' },
];

const icon = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true };

export default function Header() {
  const { lang, dark, toggleTheme, to, switchTo, plainPath } = useSite();
  const km = lang === 'km';
  const current = LANGUAGES.find((l) => l.id === lang);

  return (
    <header>
      <div className="topbar" style={{ background: 'var(--surface)', padding: '10px 32px', borderBottom: '1px solid var(--line)' }}>
        <Link to={to('/')}>
          <img src="/images/logo.png" alt="JCI Toul Kork" style={{ display: 'block', width: 129, height: 56 }} />
        </Link>

        <label className="burger">
          <input type="checkbox" aria-label={km ? 'បើកម៉ឺនុយ' : 'Menu'} />
          <svg className="open" {...icon} width="24" height="24" strokeWidth="2.2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          <svg className="shut" {...icon} width="24" height="24" strokeWidth="2.2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </label>

        <nav className="topnav">
          {NAV.map(([path, en, kh]) => {
            const active = plainPath === path;
            return (
              <Link key={path} to={to(path)} aria-current={active ? 'page' : undefined}
                style={{ color: 'var(--text)', fontWeight: 600, fontSize: 15, ...(active && { borderBottom: '3px solid #FFC53D', paddingBottom: 4 }) }}>
                {km ? kh : en}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button type="button" onClick={toggleTheme} aria-label={km ? 'ប្ដូររបៀបភ្លឺ ឬងងឹត' : 'Switch light or dark mode'}
            style={{ width: 50, height: 50, borderRadius: 12, border: '1px solid var(--line)', background: 'transparent', color: 'var(--text)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            {dark ? (
              <svg {...icon}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" /></svg>
            ) : (
              <svg {...icon}><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>
            )}
          </button>

          <details className="lang">
            <summary aria-label={`${km ? 'ភាសា' : 'Language'}: ${current.label}`}>
              <img className="flag" src={current.flag} alt="" width="24" height="18" />
              <span>{current.label}</span>
              <svg className="chev" {...icon} width="16" height="16" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
            </summary>
            <div className="langmenu">
              {LANGUAGES.map((l) => (
                <Link key={l.id} to={switchTo(l.id)} lang={l.id} aria-current={l.id === lang ? 'true' : undefined}>
                  <img className="flag" src={l.flag} alt="" width="24" height="18" />
                  {l.label}
                </Link>
              ))}
            </div>
          </details>

          <Link to={to('/join')} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 50, padding: '0 24px', borderRadius: 12, background: '#FFC53D', color: '#07142B', fontWeight: 800, fontSize: 15 }}>
            {km ? 'ចូលរួម' : 'Join us'}
          </Link>
        </div>
      </div>
    </header>
  );
}

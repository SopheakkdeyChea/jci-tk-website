import { useSite } from '../context/SiteContext';

export default function ToTop() {
  const { lang } = useSite();
  const label = lang === 'km' ? 'ត្រឡប់ទៅលើ' : 'Back to top';
  return (
    <button type="button" className="totop" aria-label={label} title={label}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}

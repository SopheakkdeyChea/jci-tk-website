import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

const SiteContext = createContext(null);

function savedTheme() {
  try {
    return localStorage.getItem('theme') === 'dark';
  } catch {
    return false;
  }
}

export function SiteProvider({ children }) {
  const { pathname } = useLocation();
  const [dark, setDark] = useState(savedTheme); // light by default
  const lang = pathname === '/km' || pathname.startsWith('/km/') ? 'km' : 'en';

  useEffect(() => {
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // private browsing: the choice is simply not remembered
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const inLang = (path, target) => (target === 'km' ? (path === '/' ? '/km' : `/km${path}`) : path);
    const plainPath = lang === 'km' ? pathname.slice(3) || '/' : pathname;
    return {
      lang,
      dark,
      toggleTheme: () => setDark((d) => !d),
      to: (path) => inLang(path, lang),
      switchTo: (target) => inLang(plainPath, target),
      plainPath,
    };
  }, [lang, dark, pathname]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

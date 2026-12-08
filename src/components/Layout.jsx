import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteProvider, useSite } from '../context/SiteContext';
import { ContentProvider } from '../context/ContentContext';
import Header from './Header';
import Footer from './Footer';
import ToTop from './ToTop';

function Shell() {
  const { lang, dark } = useSite();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Counts one visit per browser session. The website's own server adds the country; nothing personal is sent.
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    try {
      if (sessionStorage.getItem('jci-visit')) return;
      sessionStorage.setItem('jci-visit', '1');
      fetch('/visit', { method: 'POST', keepalive: true }).catch(() => {});
    } catch { /* storage blocked: skip counting */ }
  }, []);

  return (
    <div className={`site ${dark ? 'theme-dark' : 'theme-light'} lang-${lang}`}>
      <ContentProvider>
        {/* key: closes the mobile menu and language list after navigating */}
        <Header key={pathname} />
        <Outlet />
        <ToTop />
        <Footer />
      </ContentProvider>
    </div>
  );
}

export default function Layout() {
  return (
    <SiteProvider>
      <Shell />
    </SiteProvider>
  );
}

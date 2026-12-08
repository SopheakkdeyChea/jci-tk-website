import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteProvider, useSite } from '../context/SiteContext';
import { ContentProvider } from '../context/ContentContext';
import Header from './Header';
import Footer from './Footer';
import ToTop from './ToTop';
import { trackVisit, trackPage, trackLinkClick, trackTimeOnSite } from '../utils/track';

function Shell() {
  const { lang, dark } = useSite();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // the colour of the phone's top bar follows the header, light or dark
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0F1A30' : '#FFFFFF');
  }, [dark]);

  // Anonymous statistics (see src/utils/track.js): the visit, each page viewed, clicks on key links, time on the site.
  useEffect(() => { trackVisit(); }, []);
  useEffect(() => { trackPage(pathname); }, [pathname]);
  useEffect(() => {
    document.addEventListener('click', trackLinkClick);
    const stopTiming = trackTimeOnSite();
    return () => { document.removeEventListener('click', trackLinkClick); stopTiming(); };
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

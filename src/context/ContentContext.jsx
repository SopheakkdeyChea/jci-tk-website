import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { buildContent, loadContent } from '../api/content';
import Loader from '../components/Loader';
import { useSite } from './SiteContext';

const ContentContext = createContext(null);

// One request per page load, so an admin change shows when the visitor loads the page again.
let request;

export function ContentProvider({ children }) {
  const { lang } = useSite();
  const [data, setData] = useState(undefined); // undefined: still loading, null: built-in copy

  useEffect(() => {
    let current = true;
    request ??= loadContent();
    request.first.then((result) => current && setData(result));
    // the copy from the last visit shows at once; the newer answer replaces it when the server has woken up
    request.fresh?.then((result) => current && result && setData(result));
    return () => { current = false; };
  }, []);

  const content = useMemo(
    () => (data === undefined ? null : buildContent(data, lang)),
    [data, lang],
  );

  if (!content) return <Loader />;
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);

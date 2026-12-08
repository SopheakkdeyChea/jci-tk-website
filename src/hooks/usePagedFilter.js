import { useState } from 'react';
import { toLocalDigits } from '../utils/digits';

/** Category filter plus pagination, used by the Events and Projects pages. */
export function usePagedFilter(all, size, lang) {
  const [category, setCat] = useState('all');
  const [wanted, setPage] = useState(1);

  const matches = all.filter((x) => category === 'all' || x.cat === category);
  const count = Math.max(1, Math.ceil(matches.length / size));
  const page = Math.min(wanted, count);
  // another page can be shorter, which would leave the browser at the footer: start at the top of the page
  const show = (n) => { setPage(n); window.scrollTo(0, 0); };

  return {
    category,
    setCategory: (next) => { setCat(next); setPage(1); },
    reset: () => setPage(1),
    items: matches.slice((page - 1) * size, page * size),
    empty: matches.length === 0,
    pages: Array.from({ length: count }, (_, i) => ({
      label: toLocalDigits(i + 1, lang),
      current: i + 1 === page ? 'page' : 'false',
      go: () => show(i + 1),
    })),
    paged: count > 1,
    atFirst: page === 1,
    atLast: page === count,
    goPrev: () => show(page - 1),
    goNext: () => show(page + 1),
  };
}

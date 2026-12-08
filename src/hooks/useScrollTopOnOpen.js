import { useEffect, useRef } from 'react';

/** The detail views (a board member, a project, a news story) replace the list on the same address,
 *  so the page stays wherever the list was scrolled. Jump to the top when one opens or the person
 *  moves to the previous or next one. Closing it again leaves the page alone. */
export function useScrollTopOnOpen(openId) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; } // opened by a link: the page already starts at the top
    if (openId !== -1) window.scrollTo(0, 0);
  }, [openId]);
}

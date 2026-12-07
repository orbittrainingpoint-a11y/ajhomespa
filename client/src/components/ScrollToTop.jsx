import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // A link to an in-page anchor (e.g. /contact#faq) should jump there, not
    // to the top — the target page handles its own scrollIntoView for that.
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

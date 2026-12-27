import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackEvent } from '../lib/analytics.js';

export function PageViewTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackEvent('page_view_conversion', { page_path: pathname });
  }, [pathname]);

  return null;
}

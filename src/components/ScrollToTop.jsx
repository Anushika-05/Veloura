import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const performScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.body.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    // Immediate Scroll
    performScroll();

    // Micro delayed Scroll to ensure dynamic DOM content adjustments are respected
    const timer = setTimeout(performScroll, 50);
    return () => clearTimeout(timer);
  }, [pathname, search]);

  return null;
}

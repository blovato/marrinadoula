import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES = {
  '/': 'Marrina Lunas — Doula & Maternal Care',
  '/offerings': 'Offerings & Care — Marrina Lunas',
  '/testimonials': 'Client Testimonials — Marrina Lunas',
  '/resources': 'Resources & Connect — Marrina Lunas',
};

export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];

    if (hash) {
      const id = hash.slice(1);
      // Defer one frame so the newly routed page section exists in the DOM.
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

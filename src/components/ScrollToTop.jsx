import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let frame = 0;
    let tries = 0;

    const scroll = () => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView();
          return;
        }
        if (tries < 12) {
          tries += 1;
          frame = requestAnimationFrame(scroll);
          return;
        }
      }
      window.scrollTo(0, 0);
    };

    frame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

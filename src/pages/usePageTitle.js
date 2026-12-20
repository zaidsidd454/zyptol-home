import { useEffect } from 'react';

const DEFAULT_TITLE = 'Zyptol Home — Calm, Considered Home Care';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}

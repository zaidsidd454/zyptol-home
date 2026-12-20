import { useEffect } from 'react';

// Sets a distinct browser-tab title per page.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

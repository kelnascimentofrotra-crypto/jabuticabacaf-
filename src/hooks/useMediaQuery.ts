import { useEffect, useState } from 'react';

export function useMediaQuery(query: string) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return matches;
}

/** Mesmo limite do breakpoint `dk` (layout desktop fiel às referências). */
export const DESKTOP_QUERY = '(min-width: 73.75rem)';

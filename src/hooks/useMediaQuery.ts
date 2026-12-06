import { useSyncExternalStore } from 'react';

/** Media query reativa. No servidor (pré-render) assume layout mobile; o React corrige na hidratação. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (on) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', on);
      return () => mq.removeEventListener('change', on);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Mesmo limite do breakpoint `dk` (layout desktop fiel às referências). */
export const DESKTOP_QUERY = '(min-width: 73.75rem)';

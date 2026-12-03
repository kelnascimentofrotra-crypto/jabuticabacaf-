import type { CSSProperties } from 'react';

/** Traço curvo verde usado sob palavras de destaque nas referências. */
export function Swoosh({ style, className = '' }: { style?: CSSProperties; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 30" preserveAspectRatio="none" className={`swoosh pointer-events-none ${className}`} style={style}>
      <path pathLength={1} d="M4 24C80 8 190 2 296 10" fill="none" stroke="url(#sw)" strokeWidth="7" strokeLinecap="round" />
      <defs>
        <linearGradient id="sw" x1="0" x2="1">
          <stop offset="0" stopColor="#B7FF00" stopOpacity=".2" />
          <stop offset=".25" stopColor="var(--green-a)" />
          <stop offset="1" stopColor="var(--green-b)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Três traços de "brilho" em verde elétrico. */
export function Dashes({ style, className = '', flip = false }: { style?: CSSProperties; className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 110 110" className={`pointer-events-none ${flip ? '-scale-x-100' : ''} ${className}`} style={style}>
      <g stroke="var(--green-a)" strokeWidth="13" strokeLinecap="round" fill="none">
        <path d="M14 12 22 52" />
        <path d="M40 66 86 30" />
        <path d="M52 92 98 86" />
      </g>
    </svg>
  );
}

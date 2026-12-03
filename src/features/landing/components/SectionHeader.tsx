import type { ReactNode } from 'react';

interface Props {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
  light?: boolean;
}

export function SectionHeader({ eyebrow, title, description, id, className = '', light }: Props) {
  return (
    <div className={`reveal ${className}`}>
      <p className={light ? 'eyebrow bg-lime/15 text-lime' : 'eyebrow'}>{eyebrow}</p>
      <h2 id={id} className={`display mt-4 text-[2.15rem] sm:text-5xl lg:text-[3.4rem] ${light ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {description && <p className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-ink-muted'}`}>{description}</p>}
    </div>
  );
}

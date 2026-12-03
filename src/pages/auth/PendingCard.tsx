import type { ReactNode } from 'react';

export function PendingCard({ eyebrow, title, children, actions }: { eyebrow: string; title: string; children: ReactNode; actions: ReactNode }) {
  return (
    <section className="w-full max-w-lg rounded-[28px] border border-navy/8 bg-white p-7 shadow-lift sm:p-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display mt-4 text-3xl sm:text-4xl">{title}</h1>
      <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-muted">{children}</div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>
    </section>
  );
}

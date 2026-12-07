import { CountUp } from '@/components/ui/CountUp';
import type { CSSProperties } from 'react';
import { ArrowUp, Calendar, ChartBars } from '@/components/icons';

/** Mockup conceitual do painel do profissional — valores ilustrativos, não são dados reais. */
export function DashboardCard({ style, className = '', scale = 1 }: { style?: CSSProperties; className?: string; scale?: number | string }) {
  const s = (n: number) => (typeof scale === 'number' ? `${n * scale}px` : `calc(${n} * ${scale})`);
  return (
    <div role="img" aria-label="Ilustração do painel do profissional com valores de exemplo" className={`bg-white ${className}`} style={{ borderRadius: s(30), padding: `${s(28)} ${s(30)}`, boxShadow: '0 30px 60px -24px rgb(7 27 69 / .35), 0 2px 6px rgb(7 27 69 / .06)', ...style }}>
      <div className="flex items-center justify-between">
        <p className="flex items-center font-semibold text-navy" style={{ fontSize: s(22), gap: s(12) }}>
          <ChartBars style={{ width: s(28), height: s(28) }} /> Seu painel
        </p>
        <span className="rounded-full bg-navy/6 font-bold uppercase text-ink-muted" style={{ fontSize: `max(10.5px, ${s(12)})`, padding: `${s(4)} ${s(10)}` }}>Exemplo</span>
      </div>
      <p className="font-extrabold tracking-tight text-navy" style={{ fontSize: s(44), marginTop: s(22), lineHeight: 1 }}><CountUp value={4320.5} decimals={2} prefix="R$ " /></p>
      <p className="flex items-center font-semibold text-[var(--green-b)]" style={{ fontSize: s(20), marginTop: s(10), gap: s(6) }}>
        <ArrowUp style={{ width: s(20), height: s(20) }} /> <CountUp value={32} prefix="+" suffix="%" /> este mês
      </p>
      <svg viewBox="0 0 320 90" className="draw w-full" style={{ marginTop: s(8) }} aria-hidden>
        <path pathLength={1} d="M0 80C40 60 60 40 95 52s50 22 85 8 40-34 75-22 40-20 60-34" fill="none" stroke="var(--green-a)" strokeWidth="5" strokeLinecap="round" />
        <circle className="draw-dot" cx="312" cy="8" r="9" fill="#B7FF00" stroke="#063B35" strokeWidth="3" />
      </svg>
      <p className="inline-flex items-center rounded-full font-semibold text-navy" style={{ fontSize: s(19), marginTop: s(14), padding: `${s(10)} ${s(20)}`, gap: s(12), background: 'color-mix(in srgb, #B7FF00 25%, white)' }}>
        <Calendar style={{ width: s(24), height: s(24) }} /> 24 reservas hoje
      </p>
    </div>
  );
}

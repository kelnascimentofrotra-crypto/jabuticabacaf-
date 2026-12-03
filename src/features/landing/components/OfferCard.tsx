import type { CSSProperties } from 'react';
import { ArrowRight, Clock } from '@/components/icons';

/** Card único e demonstrativo do hero (sem oferta real). */
export function OfferCard({ style, className = '', scale = 1 }: { style?: CSSProperties; className?: string; scale?: number | string }) {
  const s = (n: number) => (typeof scale === 'number' ? `${n * scale}px` : `calc(${n} * ${scale})`);
  return (
    <div role="img" aria-label="Exemplo ilustrativo: Escova + Hidratação em horário livre, de R$ 120,00 por R$ 69,90, hoje das 15h às 17h" className={`bg-white ${className}`} style={{ borderRadius: s(30), padding: `${s(20)} ${s(28)} ${s(26)}`, boxShadow: '0 30px 60px -24px rgb(7 27 69 / .35), 0 2px 6px rgb(7 27 69 / .08)', ...style }}>
      <span aria-hidden className="absolute right-0 top-0 block" style={{ width: s(46), height: s(46), borderTopRightRadius: s(30), background: 'linear-gradient(225deg, #F8FAF5 50%, #dfe5ea 50%)' }} />
      <span className="btn-green inline-block rounded-full font-bold whitespace-nowrap text-white" style={{ fontSize: s(19), padding: `${s(8)} ${s(20)}` }}>
        Exemplo ilustrativo
      </span>
      <p className="font-bold text-navy" style={{ fontSize: s(26), marginTop: s(14) }}>Escova + Hidratação</p>
      <p className="font-semibold text-ink-muted line-through decoration-2" style={{ fontSize: s(24), marginTop: s(6) }}>R$ 120,00</p>
      <p className="font-extrabold leading-none tracking-tight text-navy" style={{ marginTop: s(2) }}>
        <span style={{ fontSize: s(36) }}>R$ </span>
        <span style={{ fontSize: s(64) }}>69,90</span>
      </p>
      <p className="flex items-center font-semibold text-navy" style={{ fontSize: s(23), marginTop: s(12), gap: s(12) }}>
        <Clock style={{ width: s(30), height: s(30) }} /> Hoje, 15h às 17h
      </p>
      <span aria-hidden className="flex items-center justify-center rounded-full bg-navy font-bold text-white" style={{ fontSize: s(21), height: s(66), marginTop: s(16), gap: s(10) }}>
        Reservar agora <ArrowRight style={{ width: s(22), height: s(22) }} />
      </span>
    </div>
  );
}

import { useId, useState, type ComponentType, type SVGProps } from 'react';
import art from '@/assets/art/faq.webp';
import bubble from '@/assets/art/icon-duvida.webp';
import photo from '@/assets/images/faq.webp';
import { Ban, Calendar, Card, Headset, Plus, Shield } from '@/components/icons';
import { SECTIONS } from '@/config/routes';
import { FAQ } from '../data';
import { at, fs, u } from '../stage';
import { Dashes, Swoosh } from '../components/Deco';
import { Waves } from '../components/Waves';

const ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [Calendar, Card, Shield, Ban, Headset];
const QUESTIONS = ['Como fazer uma reserva?', 'Quais são as formas de pagamento?', 'É seguro usar a Vacancy?', 'Posso cancelar uma reserva?', 'Como entrar em contato com o suporte?'];

function Accordion({ desktop = false }: { desktop?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <div className="flex flex-col" style={{ gap: desktop ? u(10) : 10 }}>
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        const Icon = ICONS[i];
        const b = `${base}-b${i}`;
        const pId = `${base}-p${i}`;
        return (
          <div key={item.q} className={`soft fx-card bg-white ${isOpen ? 'ring-2 ring-lime' : ''}`} style={{ borderRadius: desktop ? u(20) : 18 }}>
            <h3>
              <button id={b} type="button" aria-expanded={isOpen} aria-controls={pId} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center text-left font-bold text-navy" style={desktop ? { ...fs(25), height: u(66), paddingInline: `${u(30)} ${u(24)}`, gap: u(36) } : { fontSize: 16, minHeight: 60, padding: '8px 14px', gap: 14 }}>
                <span className="flex shrink-0 items-center justify-center rounded-full bg-navy/5" style={desktop ? { width: u(52), height: u(52) } : { width: 40, height: 40 }}>
                  <Icon strokeWidth={2.4} style={desktop ? { width: u(32), height: u(32) } : { width: 22, height: 22 }} />
                </span>
                <span className="flex-1">{QUESTIONS[i]}</span>
                <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 bg-navy text-lime' : 'bg-lime text-navy'}`} style={desktop ? { width: u(42), height: u(42) } : { width: 32, height: 32 }}>
                  <Plus strokeWidth={3} style={desktop ? { width: u(24), height: u(24) } : undefined} />
                </span>
              </button>
            </h3>
            <div id={pId} role="region" aria-labelledby={b} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`} {...({ inert: isOpen ? undefined : '' } as object)}>
              <div className="overflow-hidden">
                <p className="text-ink-muted" style={desktop ? { ...fs(19, 28), padding: `0 ${u(30)} ${u(20)} ${u(118)}` } : { fontSize: 15, lineHeight: 1.55, padding: '0 16px 16px 68px' }}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SupportBar({ desktop = false }: { desktop?: boolean }) {
  if (!desktop)
    return (
      <div className="rounded-[26px] bg-navy p-6 text-white ring-2 ring-lime/40">
        <Headset className="text-4xl text-lime" />
        <p className="mt-3 text-xl font-bold">Não encontrou o que procurava?</p>
        <p className="mt-1 text-white/80">Nossos canais oficiais de suporte serão divulgados em breve.</p>
        <span aria-disabled="true" className="mt-5 flex h-14 items-center justify-center rounded-full bg-lime text-lg font-bold text-navy">Suporte em breve</span>
      </div>
    );
  return (
    <div className="relative flex items-center bg-navy text-white" style={{ width: u(1165), height: u(133), borderRadius: u(66), boxShadow: `inset 0 0 0 ${u(2.5)} color-mix(in srgb, #B7FF00 70%, #087BFF)` }}>
      <Headset className="shrink-0 text-lime" style={{ width: u(86), height: u(86), marginLeft: u(62) }} />
      <div style={{ marginLeft: u(34) }}>
        <p className="font-bold" style={fs(27.5, 34)}>Não encontrou o que procurava?</p>
        <p className="font-medium text-white/90" style={fs(23, 32)}>Nossos canais de suporte chegam <span className="text-lime">em breve.</span></p>
      </div>
      <span aria-hidden className="absolute bg-white/35" style={at(712, 30, 2, 74)} />
      <span aria-disabled="true" className="absolute flex items-center justify-center rounded-full bg-lime font-bold text-navy" style={{ ...at(770, 24, 333, 85), ...fs(25) }}>
        Suporte em breve
      </span>
    </div>
  );
}

export function Faq() {
  return (
    <section id={SECTIONS.faq} aria-labelledby="faq-title" className="seq relative bg-white">
      {/* Desktop: lista em fluxo para o acordeão poder expandir */}
      <div className="stage hidden dk:block" style={{ minHeight: u(941) }}>
        <img src={art} alt="" aria-hidden width={2472} height={941} loading="lazy" decoding="async" className="stage-art" style={{ bottom: 0 }} />
        <img src={bubble} alt="" aria-hidden width={155} height={130} loading="lazy" className="float" style={at(40, 30, 155, 130)} />
        <p className="flex items-center rounded-full font-semibold text-navy" style={{ ...at(205, 55, undefined, 47), ...fs(22), fontWeight: 700, paddingInline: u(32), background: 'color-mix(in srgb, #B7FF00 70%, white)' }}>Tire suas dúvidas</p>
        <Dashes className="dashes" style={at(650, 85, 110, 105)} />
        <h2 id="faq-title" className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(198, 102), ...fs(94, 80), letterSpacing: '-0.02em' }}>
          Perguntas<br /><span className="tg">Frequentes</span>
        </h2>
        <p className="font-bold text-navy" style={{ ...at(72, 284), ...fs(24.5) }}>Encontre aqui as principais informações sobre a Vacancy.</p>
        <p className="font-medium text-[#0c2a6b]" style={{ ...at(72, 320), ...fs(22.5) }}>
          Se ainda tiver dúvidas, estamos prontos <span className="relative">para ajudar!<Swoosh className="absolute left-0" style={{ top: '95%', width: '100%', height: u(12) }} /></span>
        </p>
        <div className="relative" style={{ paddingTop: u(385), marginLeft: u(70), width: u(738) }}>
          <Accordion desktop />
        </div>
        <div className="cover relative" style={{ marginTop: u(17), marginLeft: u(255), paddingBottom: u(36) }}>
          <SupportBar desktop />
        </div>
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-24 pt-16 dk:hidden">
        <div className="mob container-page grid gap-10 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={bubble} alt="" aria-hidden width={155} height={130} loading="lazy" decoding="async" className="w-16" />
              <p className="rounded-full px-4 py-2 text-sm font-semibold text-navy" style={{ background: 'color-mix(in srgb, #B7FF00 70%, white)' }}>Tire suas dúvidas</p>
            </div>
            <h2 className="mt-4 text-[2.8rem] leading-[.95] font-extrabold tracking-[-0.02em] text-navy sm:text-6xl">Perguntas <span className="tg">Frequentes</span></h2>
            <p className="mt-4 font-bold text-navy">Encontre aqui as principais informações sobre a Vacancy.</p>
            <p className="mt-1 font-medium text-[#0c2a6b]">Se ainda tiver dúvidas, estamos prontos para ajudar!</p>
            <div className="mt-7"><Accordion /></div>
          </div>
          <img src={photo} alt="Mulher pensativa com a mão no queixo" width={435} height={760} loading="lazy" decoding="async" className="mx-auto hidden w-full max-w-[360px] self-center rounded-[32px] object-cover md:block" />
        </div>
        <div className="mob container-page mt-8"><SupportBar /></div>
        <Waves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
    </section>
  );
}

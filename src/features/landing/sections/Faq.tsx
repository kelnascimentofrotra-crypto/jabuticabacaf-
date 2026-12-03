import { useId, useState } from 'react';
import img from '@/assets/images/faq.webp';
import { Headset, Plus } from '@/components/icons';
import { SECTIONS } from '@/config/routes';
import { FAQ } from '../data';
import { SectionHeader } from '../components/SectionHeader';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id={SECTIONS.faq} aria-labelledby="faq-title" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-20 size-[520px] rounded-full bg-lime/25 blur-3xl" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div>
          <SectionHeader
            id="faq-title"
            eyebrow="Tire suas dúvidas"
            title={<>Perguntas <span className="text-gradient-green">frequentes</span></>}
            description="Encontre aqui as principais informações sobre a Vacancy."
          />

          <div className="reveal mt-9 space-y-3">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-b${i}`;
              const panelId = `${baseId}-p${i}`;
              return (
                <div key={item.q} className={`rounded-3xl border bg-snow transition-colors duration-300 ${isOpen ? 'border-lime shadow-card' : 'border-navy/8'}`}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left text-[17px] font-bold sm:px-6 sm:py-5"
                    >
                      {item.q}
                      <span aria-hidden className={`flex size-8 shrink-0 items-center justify-center rounded-full text-lg transition-all duration-300 ${isOpen ? 'rotate-45 bg-navy text-lime' : 'bg-lime text-navy'}`}>
                        <Plus />
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`} {...({ inert: isOpen ? undefined : '' } as object)}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-muted sm:px-6">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="reveal relative mx-auto flex w-full max-w-[400px] flex-col gap-6 lg:max-w-none" aria-label="Suporte">
          <div className="relative hidden lg:block">
            <div aria-hidden className="absolute -inset-3 rotate-[3deg] rounded-[48px] bg-gradient-to-br from-lime via-[#5fd31d] to-forest" />
            <img src={img} alt="Mulher pensativa com a mão no queixo" width={435} height={760} loading="lazy" decoding="async" className="relative max-h-[520px] w-full rounded-[44px] object-cover object-top" />
          </div>
          <div className="rounded-3xl bg-navy p-6 text-white">
            <Headset className="text-3xl text-lime" />
            <p className="mt-3 text-lg font-bold">Não encontrou o que procurava?</p>
            <p className="mt-1 text-sm leading-relaxed text-white/70">Os canais oficiais de suporte serão divulgados em breve.</p>
            <span className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-lime">Em breve</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

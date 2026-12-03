import img from '@/assets/images/profissional.webp';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CalendarCheck, Chart, Check, Store, Tag, Users } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { SITE } from '@/config/site';
import { SectionHeader } from '../components/SectionHeader';

const FEATURES = [
  { icon: Store, text: 'Publique seus serviços' },
  { icon: CalendarCheck, text: 'Defina sua disponibilidade' },
  { icon: Tag, text: 'Escolha o desconto de cada horário' },
  { icon: Users, text: 'Alcance novos clientes' },
];

/** Mockup conceitual do painel — sem dados reais. */
function DashboardMockup() {
  return (
    <div className="w-[240px] rounded-3xl bg-white p-5 text-navy shadow-lift sm:w-[260px]" role="img" aria-label="Ilustração conceitual do painel do profissional">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-bold"><Chart className="text-electric" /> Seu painel</p>
        <span className="rounded-full bg-navy/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-muted">Ilustrativo</span>
      </div>
      <div className="mt-4 space-y-2" aria-hidden>
        <div className="h-3 w-24 rounded-full bg-navy/10" />
        <div className="h-6 w-36 rounded-lg bg-navy/15" />
      </div>
      <svg viewBox="0 0 220 70" className="mt-3 w-full" aria-hidden>
        <defs>
          <linearGradient id="dm-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#B7FF00" stopOpacity=".45" />
            <stop offset="1" stopColor="#B7FF00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 58C30 50 45 56 70 44s45-6 70-18 50-6 80-22V70H0Z" fill="url(#dm-fill)" />
        <path d="M0 58C30 50 45 56 70 44s45-6 70-18 50-6 80-22" fill="none" stroke="#6fd61a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="218" cy="5" r="5" fill="#B7FF00" stroke="#063B35" strokeWidth="2" />
      </svg>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-lime/30 px-3 py-2 text-xs font-bold text-forest">
        <CalendarCheck /> Reservas do dia
      </div>
    </div>
  );
}

export function ForProfessionals() {
  return (
    <section id={SECTIONS.professionals} aria-labelledby="pro-title" className="py-6 sm:py-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-navy via-[#08264f] to-forest px-6 py-14 text-white sm:px-10 sm:py-16 lg:rounded-[48px] lg:px-16 lg:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-[460px] rounded-full bg-lime/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 size-[380px] rounded-full bg-electric/25 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <SectionHeader
                light
                id="pro-title"
                eyebrow="Para profissionais e estabelecimentos"
                title={<>Transforme horários ociosos em <span className="text-lime">novas oportunidades</span> de faturamento.</>}
                description="Publique seus serviços, defina sua disponibilidade e o desconto de cada horário. A Vacancy leva seus horários livres até quem está procurando."
              />

              <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
                {FEATURES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 rounded-2xl bg-white/6 px-4 py-3 ring-1 ring-white/10">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime text-lg text-navy"><Icon /></span>
                    <span className="font-semibold">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="reveal mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">
                <Button to={ROUTES.signupProfessional} size="lg" iconLeft={<Store />} iconRight={<ArrowRight />}>
                  Cadastrar meu negócio
                </Button>
                <ul className="space-y-1 text-sm text-white/80">
                  <li className="flex items-center gap-2"><Check className="text-lime" /> Cadastro gratuito</li>
                  <li className="flex items-center gap-2"><Check className="text-lime" /> Comissão de {SITE.partnerCommission} somente sobre vendas concluídas</li>
                </ul>
              </div>
            </div>

            <div className="reveal relative mx-auto w-full max-w-[380px] pb-10 lg:max-w-[420px]">
              <div aria-hidden className="absolute inset-x-4 bottom-6 top-8 rounded-[40px] bg-gradient-to-br from-lime to-[#3fae1d]" />
              <img src={img} alt="Profissional sorridente usando avental com a marca Vacancy" width={507} height={769} loading="lazy" decoding="async" className="relative w-full rounded-[40px] object-cover" />
              <div className="animate-float absolute -bottom-2 -left-2 sm:-left-10">
                <DashboardMockup />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import img from '@/assets/images/consumidor.webp';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Bolt, CalendarCheck, Compass, Search, Tag } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { SectionHeader } from '../components/SectionHeader';

const BENEFITS = [
  { icon: Tag, title: 'Preços especiais', text: 'Economize em serviços com horários disponíveis.' },
  { icon: Compass, title: 'Descubra perto de você', text: 'Conheça profissionais e estabelecimentos da sua região.' },
  { icon: Bolt, title: 'Reserve em poucos passos', text: 'Escolha, pague e garanta o seu horário.' },
  { icon: CalendarCheck, title: 'Tudo em um só lugar', text: 'Informações e confirmação da reserva na sua conta.' },
];

export function Benefits() {
  return (
    <section id={SECTIONS.benefits} aria-labelledby="ben-title" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div>
          <SectionHeader
            id="ben-title"
            eyebrow="Vantagens para você"
            title={<>Mais economia nos <span className="text-gradient-green">serviços que você ama.</span></>}
            description="Na Vacancy você encontra serviços em horários disponíveis, com preços especiais, perto de você."
          />
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="reveal group flex gap-4 rounded-3xl border border-navy/8 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-lime" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-xl text-lime transition-colors group-hover:bg-forest">
                  <Icon />
                </span>
                <div>
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="reveal mt-9">
            <Button to={ROUTES.clientSearch} size="lg" iconLeft={<Search />} iconRight={<ArrowRight />} className="w-full sm:w-auto">
              Encontrar horários
            </Button>
          </div>
        </div>

        <div className="reveal relative mx-auto w-full max-w-[400px] lg:max-w-none">
          <div aria-hidden className="absolute -inset-3 rounded-[48px] bg-gradient-to-tl from-electric via-navy to-navy" />
          <img src={img} alt="Mulher sorrindo enquanto procura serviços no celular" width={510} height={707} loading="lazy" decoding="async" className="relative w-full rounded-[44px] object-cover" />
          <div className="absolute -bottom-5 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl bg-navy px-5 py-4 text-center text-white shadow-lift ring-1 ring-white/10">
            <p className="font-bold">Aproveite horários que <span className="text-lime">estariam vagos.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

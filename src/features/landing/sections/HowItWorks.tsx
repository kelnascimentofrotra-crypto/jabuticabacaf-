import img from '@/assets/images/como-funciona.webp';
import { CalendarCheck, Card, QrCode, Search, Shield, Bolt, MapPin } from '@/components/icons';
import { SECTIONS } from '@/config/routes';
import { SITE } from '@/config/site';
import { SectionHeader } from '../components/SectionHeader';

const STEPS = [
  { icon: Search, title: 'Encontre', text: 'Descubra serviços e horários disponíveis perto de você.' },
  { icon: CalendarCheck, title: 'Escolha', text: 'Selecione uma opção e confira as condições do serviço.' },
  { icon: Card, title: 'Reserve e pague', text: 'Conclua a reserva com o pagamento pela plataforma.' },
  { icon: QrCode, title: 'Apresente o código', text: 'Receba a confirmação e mostre o código no estabelecimento.' },
];

const HIGHLIGHTS = [
  { icon: Shield, title: 'Pagamento na plataforma', text: 'Reserva e pagamento no mesmo lugar' },
  { icon: Bolt, title: 'Poucos passos', text: 'Do horário livre à confirmação' },
  { icon: MapPin, title: `Começando por ${SITE.launchCity}`, text: 'Crescendo região a região' },
];

export function HowItWorks() {
  return (
    <section id={SECTIONS.howItWorks} aria-labelledby="how-title" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 size-[520px] rounded-full bg-lime/20 blur-3xl" />
      <div className="container-page relative">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <SectionHeader
            id="how-title"
            eyebrow="Como funciona"
            title={<>É simples, rápido <br className="hidden sm:block" />e <span className="underline-swoosh text-gradient-green italic">seguro!</span></>}
            description="Encontre um horário livre, reserve em poucos passos e aproveite o serviço pagando menos."
          />
          <div className="reveal relative mx-auto hidden w-full max-w-[460px] md:block">
            <div aria-hidden className="absolute inset-x-6 -bottom-4 top-10 rounded-[40px] bg-gradient-to-tr from-forest via-[#3fae1d] to-lime" />
            <img src={img} alt="Mulher sorridente apontando para o celular" width={617} height={443} loading="lazy" decoding="async" className="relative w-full rounded-[40px] object-cover shadow-lift" />
          </div>
        </div>

        <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <span aria-hidden className="absolute left-[12%] right-[12%] top-[54px] hidden h-[3px] rounded-full bg-gradient-to-r from-lime via-[#6fd61a] to-electric lg:block" />
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal relative flex gap-4 rounded-3xl border border-navy/8 bg-snow/80 p-5 shadow-card backdrop-blur transition-transform duration-300 hover:-translate-y-1 sm:flex-col sm:p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-base font-extrabold text-lime">{i + 1}</span>
                <span className="hidden size-14 items-center justify-center rounded-2xl bg-white text-[26px] text-electric shadow-card sm:flex">
                  <Icon />
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul className="reveal mt-10 grid gap-5 rounded-[28px] bg-navy px-6 py-6 text-white sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15 sm:px-2">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 sm:justify-center sm:px-6">
              <Icon className="shrink-0 text-3xl text-lime" />
              <div>
                <p className="font-bold">{title}</p>
                <p className="text-sm text-white/65">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

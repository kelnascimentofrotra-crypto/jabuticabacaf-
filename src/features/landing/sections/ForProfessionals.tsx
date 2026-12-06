import { Link } from 'react-router-dom';
import art from '@/assets/art/profissionais.webp';
import photo from '@/assets/images/profissional.webp';
import { ArrowRight, Bolt, Briefcase, Calendar, ChartBars, Handshake, Shield, Store, Tag, Users } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { SITE } from '@/config/site';
import { at, fs, u } from '../stage';
import { Dashes, Swoosh } from '../components/Deco';
import { DashboardCard } from '../components/DashboardCard';
import { Waves } from '../components/Waves';

const FEATURES = [
  { icon: ChartBars, text: ['Aumente sua', 'ocupação'], x: 88, y: 465 },
  { icon: Users, text: ['Conquiste', 'novos clientes'], x: 405, y: 465 },
  { icon: Calendar, text: ['Gerencie suas', 'reservas facilmente'], x: 88, y: 548 },
  { icon: Tag, text: ['Defina seus horários', 'e descontos'], x: 405, y: 548 },
];
const BAR = [
  { icon: Handshake, text: ['Parceria que', 'faz a diferença'] },
  { icon: Shield, text: ['Pagamento seguro', 'pela plataforma'] },
  { icon: Bolt, text: [`Comissão de ${SITE.partnerCommission} só sobre`, 'vendas concluídas'] },
];
const pale = 'color-mix(in srgb, #B7FF00 22%, white)';

export function ForProfessionals() {
  return (
    <section id={SECTIONS.professionals} aria-labelledby="pro-title" className="seq relative bg-white">
      {/* Desktop */}
      <div className="stage hidden dk:block" style={{ height: u(941) }}>
        <img src={art} alt="" aria-hidden width={2472} height={941} loading="lazy" decoding="async" className="stage-art" style={{ top: 0 }} />
        <Dashes className="dashes" style={at(600, 95, 120, 120)} />
        <p className="flex items-center rounded-full font-semibold text-navy" style={{ ...at(70, 62, undefined, 50), ...fs(20.5), gap: u(16), paddingInline: `${u(24)} ${u(20)}`, background: pale }}>
          <Store style={{ width: u(30), height: u(30) }} /> Para profissionais e estabelecimentos
        </p>
        <h2 id="pro-title" className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(86, 132), ...fs(74, 71), letterSpacing: '-0.02em' }}>
          Transforme<br />horários ociosos em<br /><span className="tg">mais faturamento</span>!
        </h2>
        <p className="font-semibold text-navy" style={{ ...at(88, 372, 700), ...fs(25.5, 34) }}>
          Cadastre seus serviços, defina seus descontos<br />e alcance novos clientes de forma simples e eficiente.
        </p>
        <ul>
          {FEATURES.map(({ icon: Icon, text, x, y }) => (
            <li key={text[0]} className="absolute flex items-center font-semibold text-navy" style={{ ...at(x, y), ...fs(21, 26), gap: u(18) }}>
              <span className="flex shrink-0 items-center justify-center rounded-full" style={{ width: u(64), height: u(64), background: pale }}>
                <Icon strokeWidth={2.4} style={{ width: u(30), height: u(30) }} />
              </span>
              <span>{text[0]}<br />{text[1]}</span>
            </li>
          ))}
        </ul>
        <Link to={ROUTES.signupProfessional} className="pulse fx fx-sheen flex items-center justify-center rounded-full bg-lime font-extrabold text-navy shadow-[0_14px_30px_-14px_rgb(143_212_0)]" style={{ ...at(88, 640, 400, 75), ...fs(23.5), gap: u(16) }}>
          <Briefcase style={{ width: u(30), height: u(30) }} /> Cadastrar meu negócio <ArrowRight style={{ width: u(26), height: u(26) }} />
        </Link>
        <p className="text-center font-medium text-ink-muted" style={{ ...at(40, 727, 496), ...fs(16.5) }}>
          Cadastro <span className="relative">gratuito<Swoosh className="absolute left-0" style={{ top: '100%', width: '100%', height: u(10) }} /></span>, comissão só sobre vendas concluídas.
        </p>
        <DashboardCard scale="var(--u)" className="cover float absolute" style={{ ...at(1220, 160, 378, 388), transform: 'rotate(4deg)' }} />
        <ul className="cover absolute flex items-center bg-navy text-white" style={{ ...at(446, 764, 1134, 133), borderRadius: u(34), border: `${u(1.5)} solid rgb(255 255 255 / .12)` }}>
          {BAR.map(({ icon: Icon, text }, i) => (
            <li key={text[0]} className="relative flex h-full items-center" style={{ width: u(i === 2 ? 444 : 345), paddingLeft: u(i === 0 ? 45 : 50), gap: u(20) }}>
              {i > 0 && <span aria-hidden className="absolute left-0 bg-white/35" style={{ width: u(2), height: u(66) }} />}
              <Icon className="shrink-0 text-lime" style={{ width: u(60), height: u(60) }} />
              <span className="font-medium" style={fs(22.5, 28)}>{text[0]}<br />{text[1]}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-24 pt-16 dk:hidden">
        <div className="mob container-page grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-navy" style={{ background: pale }}><Store /> Para profissionais e estabelecimentos</p>
            <h2 className="mt-4 text-[2.5rem] leading-[1] font-extrabold tracking-[-0.02em] text-navy sm:text-5xl">Transforme horários ociosos em <span className="tg">mais faturamento</span>!</h2>
            <p className="mt-4 text-[17px] leading-relaxed font-medium text-navy">Cadastre seus serviços, defina seus descontos e alcance novos clientes de forma simples e eficiente.</p>
            <ul className="mt-6 grid grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, text }) => (
                <li key={text[0]} className="flex items-center gap-3 text-[15px] leading-snug font-medium text-navy">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full text-xl" style={{ background: pale }}><Icon /></span>
                  {text.join(' ')}
                </li>
              ))}
            </ul>
            <Link to={ROUTES.signupProfessional} className="pulse fx fx-sheen mt-8 flex h-15 items-center justify-center gap-3 rounded-full bg-lime text-lg font-extrabold text-navy sm:inline-flex sm:px-9">
              <Briefcase className="text-xl" /> Cadastrar meu negócio <ArrowRight />
            </Link>
            <p className="mt-3 text-center text-sm font-medium text-ink-muted sm:text-left">Cadastro gratuito, comissão só sobre vendas concluídas.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[420px] pb-10">
            <div aria-hidden className="absolute inset-x-6 bottom-10 top-10 rounded-[48%_52%_40%_60%] bg-gradient-to-br from-lime to-[var(--green-b)]" />
            <img src={photo} alt="Profissional sorridente usando avental com a marca Vacancy" width={507} height={769} loading="lazy" decoding="async" className="relative w-[78%] rounded-[32px] object-cover" />
            <DashboardCard scale={0.58} className="absolute -right-1 bottom-0 rotate-[4deg]" style={{ width: 222 }} />
          </div>
        </div>
        <ul className="mob container-page mt-10 grid gap-4 sm:grid-cols-3">
          {BAR.map(({ icon: Icon, text }) => (
            <li key={text[0]} className="flex items-center gap-4 rounded-[22px] bg-navy p-5 text-white">
              <Icon className="shrink-0 text-4xl text-lime" /> <span className="font-medium">{text.join(' ')}</span>
            </li>
          ))}
        </ul>
        <Waves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
    </section>
  );
}

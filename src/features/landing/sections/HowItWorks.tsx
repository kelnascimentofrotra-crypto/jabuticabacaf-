import art from '@/assets/art/como-funciona.webp';
import photo from '@/assets/images/como-funciona.webp';
import iBusque from '@/assets/art/icon-busque.webp';
import iReserve from '@/assets/art/icon-reserve.webp';
import iPague from '@/assets/art/icon-pague.webp';
import iEconomize from '@/assets/art/icon-economize.webp';
import { Bolt, Shield, Star } from '@/components/icons';
import { SECTIONS } from '@/config/routes';
import { SITE } from '@/config/site';
import { at, fs, u } from '../stage';
import { Swoosh } from '../components/Deco';
import { Waves } from '../components/Waves';

const Y = 105;
const STEPS = [
  { title: 'Busque', text: ['Encontre o serviço ideal', 'perto de você.'], icon: iBusque, x: 77, w: 350, ix: 193, iy: -25, iw: 150, ih: 155 },
  { title: 'Reserve', text: ['Escolha o melhor horário', 'e confirme sua reserva.'], icon: iReserve, x: 466, w: 350, ix: 194, iy: -30, iw: 150, ih: 155 },
  { title: 'Pague', text: ['Finalize sua compra', 'pela plataforma.'], icon: iPague, x: 855, w: 360, ix: 190, iy: 0, iw: 155, ih: 132 },
  { title: 'Economize', text: ['Aproveite o serviço', 'com desconto!'], icon: iEconomize, x: 1260, w: 345, ix: 198, iy: -25, iw: 154, ih: 165 },
];
const HIGHLIGHTS = [
  { icon: Shield, title: 'Pagamento na plataforma', text: 'Tudo em um só lugar' },
  { icon: Bolt, title: 'Reserva rápida', text: 'Em poucos passos' },
  { icon: Star, title: 'Profissionais da região', text: `Começando por ${SITE.launchCity}` },
];

function Eyebrow({ desktop = false }: { desktop?: boolean }) {
  return (
    <p className="flex items-center rounded-full font-extrabold uppercase text-navy" style={desktop ? { ...fs(17.5), height: u(38), gap: u(14), paddingInline: u(18), background: 'color-mix(in srgb, #B7FF00 30%, white)' } : { fontSize: 12, height: 32, gap: 10, paddingInline: 14, background: 'color-mix(in srgb, #B7FF00 30%, white)', display: 'inline-flex' }}>
      <span aria-hidden className="rounded-full bg-[var(--green-a)]" style={{ width: desktop ? u(16) : 12, height: desktop ? u(3) : 2 }} />
      Como funciona
      <span aria-hidden className="rounded-full bg-[var(--green-a)]" style={{ width: desktop ? u(16) : 12, height: desktop ? u(3) : 2 }} />
    </p>
  );
}

export function HowItWorks() {
  return (
    <section id={SECTIONS.howItWorks} aria-labelledby="how-title" className="seq relative bg-white">
      {/* Desktop */}
      <div className="stage hidden dk:block" style={{ height: u(941 - Y) }}>
        <img src={art} alt="" aria-hidden width={2472} height={841} loading="lazy" decoding="async" className="stage-art" style={{ top: u(100 - Y) }} />
        <div style={at(78, 150 - Y)}><Eyebrow desktop /></div>
        <h2 id="how-title" className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(76, 205 - Y), ...fs(94.5, 86), letterSpacing: '-0.02em' }}>
          É simples,<br /><span className="italic">rápido e <span className="tg" style={{ paddingRight: u(14) }}>seguro!</span></span>
        </h2>
        <Swoosh style={at(520, 372 - Y, 270, 30)} />
        <p className="font-semibold text-ink-muted" style={{ ...at(78, 410 - Y, 660), ...fs(25.5, 35) }}>
          Encontre ofertas incríveis, reserve em segundos<br />e aproveite o seu tempo <strong className="font-bold text-navy">gastando menos.</strong>
        </p>
        {STEPS.slice(0, 3).map((s, i) => (
          <span key={i} aria-hidden className="absolute bg-[var(--green-a)]" style={at(s.x + s.w, 625 - Y, STEPS[i + 1].x - s.x - s.w, 3)} />
        ))}
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title} className="soft fx-card absolute bg-white" style={{ ...at(s.x, 530 - Y, s.w, 192), borderRadius: u(26) }}>
              <span className="absolute flex items-center justify-center rounded-full bg-navy font-extrabold text-white" style={{ ...at(23, 20, 42, 42), ...fs(23) }}>{i + 1}</span>
              <img src={s.icon} alt="" aria-hidden loading="lazy" decoding="async" className="fx-icon absolute" style={at(s.ix, s.iy, s.iw, s.ih)} />
              <h3 className="absolute font-extrabold text-navy" style={{ ...at(25, 78), ...fs(30.5) }}>{s.title}</h3>
              <p className="absolute font-medium text-ink-muted" style={{ ...at(25, 122), ...fs(19.5, 25) }}>{s.text[0]}<br />{s.text[1]}</p>
            </li>
          ))}
        </ol>
        <ul className="cover absolute flex items-center rounded-full bg-navy text-white" style={{ ...at(74, 781 - Y, 1198, 113) }}>
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative flex h-full items-center" style={{ width: i === 2 ? u(416) : u(391), paddingLeft: u(i === 0 ? 50 : 72), gap: u(22) }}>
              {i > 0 && <span aria-hidden className="absolute left-0 bg-white/40" style={{ width: u(2), height: u(50) }} />}
              <Icon className="shrink-0 text-lime" style={{ width: u(54), height: u(54) }} />
              <span>
                <span className="block font-semibold whitespace-nowrap" style={fs(21.5, 28)}>{title}</span>
                <span className="block text-white/80" style={fs(17.5, 24)}>{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-24 pt-16 dk:hidden">
        <div className="mob container-page">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <Eyebrow />
              <h2 className="mt-4 text-[2.7rem] leading-[.95] font-extrabold tracking-[-0.02em] text-navy sm:text-6xl">É simples,<br /><span className="italic">rápido e <span className="tg pr-2">seguro!</span></span></h2>
              <Swoosh className="ml-[40%] h-4 w-40" />
              <p className="mt-4 text-[17px] leading-relaxed font-medium text-ink-muted">Encontre ofertas incríveis, reserve em segundos e aproveite o seu tempo <strong className="text-navy">gastando menos.</strong></p>
            </div>
            <img src={photo} alt="Mulher sorridente apontando para o celular" width={617} height={443} loading="lazy" decoding="async" className="w-full rounded-[32px] object-cover" />
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="soft fx-card relative flex min-h-[150px] flex-col justify-end overflow-visible rounded-[24px] bg-white p-5 pr-28">
                <span className="absolute left-5 top-5 flex size-10 items-center justify-center rounded-full bg-navy text-lg font-extrabold text-white">{i + 1}</span>
                <img src={s.icon} alt="" aria-hidden loading="lazy" decoding="async" className="fx-icon absolute right-3 top-2 w-24" />
                <h3 className="mt-14 text-2xl font-extrabold text-navy">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-snug font-medium text-ink-muted">{s.text.join(' ')}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-6 grid gap-5 rounded-[28px] bg-navy p-6 text-white sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4">
                <Icon className="shrink-0 text-4xl text-lime" />
                <span><span className="block font-semibold">{title}</span><span className="block text-sm text-white/75">{text}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <Waves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
    </section>
  );
}

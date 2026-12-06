import { Link } from 'react-router-dom';
import art from '@/assets/art/vantagens.webp';
import photo from '@/assets/images/consumidor.webp';
import { ArrowRight, Bolt, Calendar, MapPin, Piggy, Search, Shield, Smile, Users } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { at, fs, u } from '../stage';
import { Dashes, Swoosh } from '../components/Deco';
import { Waves } from '../components/Waves';

const Y = 105;
const CARDS = [
  { icon: Piggy, title: 'Descontos reais', text: ['Pague menos por', 'serviços de qualidade.'], x: 72, y: 463, w: 340, h: 114 },
  { icon: Bolt, title: 'Reserve em segundos', text: ['Escolha, pague e', 'confirme rapidinho.'], x: 432, y: 463, w: 345, h: 114 },
  { icon: MapPin, title: 'Pertinho de você', text: ['Encontre ofertas na sua', 'região.'], x: 72, y: 593, w: 340, h: 110 },
  { icon: Shield, title: 'Compra segura', text: ['Pagamento feito pela', 'própria plataforma.'], x: 432, y: 593, w: 345, h: 110 },
];
const BAR = [
  { icon: Calendar, text: ['Aproveite horários', 'que ninguém usa!'] },
  { icon: Smile, text: ['Mais economia', 'para você!'] },
];
const pale = 'color-mix(in srgb, #B7FF00 22%, white)';

function Badge({ scale }: { scale: string | number }) {
  const s = (n: number) => (typeof scale === 'number' ? `${n * scale}px` : `calc(${n} * ${scale})`);
  return (
    <div className="relative text-white" style={{ width: s(296), height: s(250), borderRadius: s(36), padding: `${s(26)} ${s(28)}`, background: 'linear-gradient(160deg, #0c2a6b, #071B45 70%)', boxShadow: '0 24px 50px -20px rgb(7 27 69 / .6), inset 0 0 0 2px rgb(8 123 255 / .35)' }}>
      <p className="font-extrabold italic" style={{ fontSize: s(30), lineHeight: 1 }}>Horários</p>
      <p className="font-extrabold italic tracking-tight text-lime" style={{ fontSize: s(92), lineHeight: 0.95 }}>livres</p>
      <p className="font-extrabold whitespace-nowrap italic" style={{ fontSize: s(31), lineHeight: 1.1 }}>com desconto</p>
      <Swoosh style={{ width: s(130), height: s(14), marginLeft: s(30) }} />
    </div>
  );
}

export function Benefits() {
  return (
    <section id={SECTIONS.benefits} aria-labelledby="ben-title" className="seq relative bg-white">
      {/* Desktop */}
      <div className="stage hidden dk:block" style={{ height: u(941 - Y) }}>
        <img src={art} alt="" aria-hidden width={2472} height={841} loading="lazy" decoding="async" className="stage-art" style={{ top: u(100 - Y) }} />
        <Dashes className="dashes" style={at(800, 150 - Y, 95, 95)} />
        <p className="flex items-center rounded-full font-semibold text-navy" style={{ ...at(72, 160 - Y, undefined, 43), ...fs(20), gap: u(16), paddingInline: `${u(20)} ${u(24)}`, background: pale }}>
          <Users style={{ width: u(30), height: u(30) }} /> Vantagens para você
        </p>
        <h2 id="ben-title" className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(73, 214 - Y), ...fs(72, 66), letterSpacing: '-0.02em' }}>
          Economize de verdade<br /><span className="tg">em serviços incríveis!</span>
        </h2>
        <p className="font-semibold text-navy" style={{ ...at(75, 370 - Y, 640), ...fs(26, 33) }}>
          Na Vacancy você encontra ofertas imperdíveis<br />em horários disponíveis, perto de você.
        </p>
        <ul>
          {CARDS.map(({ icon: Icon, title, text, x, y, w, h }) => (
            <li key={title} className="soft fx-card absolute bg-white" style={{ ...at(x, y - Y, w, h), borderRadius: u(22) }}>
              <span className="fx-icon absolute flex items-center justify-center rounded-full bg-navy text-lime" style={at(16, (h - 78) / 2, 78, 78)}>
                <Icon strokeWidth={2.2} style={{ width: u(40), height: u(40) }} />
              </span>
              <h3 className="absolute font-extrabold text-navy" style={{ ...at(115, 22), ...fs(21.5) }}>{title}</h3>
              <p className="absolute font-medium text-ink-muted" style={{ ...at(115, 53), ...fs(18, 21) }}>{text[0]}<br />{text[1]}</p>
            </li>
          ))}
        </ul>
        <Link to={ROUTES.clientSearch} className="pulse fx fx-sheen flex items-center justify-center rounded-full bg-lime font-extrabold text-navy shadow-[0_14px_30px_-14px_rgb(143_212_0)]" style={{ ...at(74, 733 - Y, 463, 87), ...fs(28), gap: u(22) }}>
          <Search style={{ width: u(38), height: u(38) }} /> Buscar ofertas agora <ArrowRight style={{ width: u(30), height: u(30) }} />
        </Link>
        <p className="font-medium text-navy" style={{ ...at(142, 834 - Y), ...fs(17.5) }}>
          Sua próxima <span className="relative">economia<Swoosh className="absolute -left-[40%]" style={{ top: '100%', width: '160%', height: u(12) }} /></span> está a um clique!
        </p>
        <div className="cover float absolute" style={{ ...at(1342, 190 - Y), transform: 'rotate(4deg)' }}><Badge scale="var(--u)" /></div>
        <ul className="cover absolute flex items-center bg-navy text-white" style={{ ...at(912, 775 - Y, 702, 130), borderRadius: u(36), border: `${u(1.5)} solid rgb(8 123 255 / .35)` }}>
          {BAR.map(({ icon: Icon, text }, i) => (
            <li key={text[0]} className="relative flex h-full items-center" style={{ width: u(i === 0 ? 378 : 320), paddingLeft: u(i === 0 ? 52 : 40), gap: u(28) }}>
              {i > 0 && <span aria-hidden className="absolute left-0 bg-white/35" style={{ width: u(2), height: u(62) }} />}
              <Icon className="shrink-0 text-lime" style={{ width: u(62), height: u(62) }} />
              <span className="font-medium" style={fs(22.5, 28)}>{text[0]}<br />{text[1]}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-24 pt-16 dk:hidden">
        <div className="mob container-page grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-navy" style={{ background: pale }}><Users /> Vantagens para você</p>
            <h2 className="mt-4 text-[2.5rem] leading-[1] font-extrabold tracking-[-0.02em] text-navy sm:text-5xl">Economize de verdade <span className="tg">em serviços incríveis!</span></h2>
            <p className="mt-4 text-[17px] leading-relaxed font-medium text-navy">Na Vacancy você encontra ofertas imperdíveis em horários disponíveis, perto de você.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[420px]">
            <img src={photo} alt="Mulher sorrindo enquanto procura serviços no celular" width={510} height={707} loading="lazy" decoding="async" className="w-[80%] rounded-[32px] object-cover" />
            <div className="absolute -right-1 top-6 rotate-[4deg]"><Badge scale={0.52} /></div>
          </div>
        </div>
        <ul className="mob container-page mt-8 grid gap-3 sm:grid-cols-2">
          {CARDS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="soft flex items-center gap-4 rounded-[20px] bg-white p-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-navy text-2xl text-lime"><Icon /></span>
              <span><span className="block font-bold text-navy">{title}</span><span className="block text-sm text-ink-muted">{text.join(' ')}</span></span>
            </li>
          ))}
        </ul>
        <div className="mob container-page mt-8 text-center sm:text-left">
          <Link to={ROUTES.clientSearch} className="pulse fx fx-sheen flex h-16 items-center justify-center gap-3 rounded-full bg-lime text-xl font-extrabold text-navy sm:inline-flex sm:px-10">
            <Search /> Buscar ofertas agora <ArrowRight />
          </Link>
          <p className="mt-3 text-sm font-medium text-navy">Sua próxima economia está a um clique!</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 rounded-[24px] bg-navy p-5 text-left text-white">
            {BAR.map(({ icon: Icon, text }) => (
              <li key={text[0]} className="flex items-center gap-3 text-sm font-medium"><Icon className="shrink-0 text-3xl text-lime" />{text.join(' ')}</li>
            ))}
          </ul>
        </div>
        <Waves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
    </section>
  );
}

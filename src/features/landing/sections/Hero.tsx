import type React from 'react';
import art from '@/assets/art/hero.webp';
import heroImg from '@/assets/images/hero.webp';
import { Bolt } from '@/components/icons';
import { at, fs, u } from '../stage';
import { Swoosh } from '../components/Deco';
import { SearchBarDesktop, SearchBarMobile } from '../components/SearchBar';
import { OfferCard } from '../components/OfferCard';
import { Waves } from '../components/Waves';
import { ViewportImg } from '@/components/ui/ViewportImg';
import { DESKTOP_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';

function HeroTitleTag({ as: Tag, ...rest }: { as: 'h1' | 'p' } & React.HTMLAttributes<HTMLElement>) {
  return <Tag {...rest} />;
}

const OVERLINE = 'Encontre profissionais e serviços perto de você com condições exclusivas em horários selecionados.';
const SUPPORT = 'Descubra serviços, encontre profissionais e aproveite ofertas especiais perto de você.';

/** Sobretexto da Hero: frase oficial, em selo compacto (quebra em 2 linhas no desktop). */
function Overline({ big = false }: { big?: boolean }) {
  return (
    <p className={`flex items-center font-semibold text-navy ${big ? '' : 'gap-3 rounded-[22px] py-2 pl-2 pr-4 text-[14px] leading-snug sm:text-[15px]'}`} style={big ? { ...fs(18.5, 25), background: 'color-mix(in srgb, #B7FF00 22%, white)', padding: `${u(9)} ${u(26)} ${u(9)} ${u(10)}`, gap: u(14), borderRadius: u(26) } : { background: 'color-mix(in srgb, #B7FF00 22%, white)' }}>
      <span className="flex shrink-0 items-center justify-center rounded-full bg-lime text-navy" style={big ? { width: u(38), height: u(38) } : { width: 30, height: 30 }}>
        <Bolt style={big ? { width: u(20), height: u(20) } : undefined} />
      </span>
      <span className="text-balance">{OVERLINE}</span>
    </p>
  );
}

export function Hero() {
  const desktop = useMediaQuery(DESKTOP_QUERY);
  return (
    <section aria-labelledby="hero-title" className="hero seq in relative bg-white">
      {/* Desktop */}
      <div className="stage hidden dk:block" style={{ height: u(941), marginTop: u(-105) }}>
        <ViewportImg only="desktop" src={art} alt="" aria-hidden width={2472} height={831} {...{ fetchpriority: "high" }} className="stage-art" style={{ top: u(110) }} />
        <div style={at(90, 132, 590)}><Overline big /></div>
        <HeroTitleTag as={desktop ? 'h1' : 'p'} id={desktop ? 'hero-title' : undefined} className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(98, 222), ...fs(82, 76), letterSpacing: '-0.02em' }}>
          Horários<br />Especiais.<br />
          <span className="tg italic" style={{ paddingRight: u(12) }}>Preços que<br />surpreendem!</span>
        </HeroTitleTag>
        <Swoosh style={at(330, 534, 300, 26)} />
        <p className="font-semibold text-navy/85" style={{ ...at(103, 566, 600), ...fs(21.5, 29) }}>
          {SUPPORT}
        </p>
        <SearchBarDesktop style={at(100, 640, 720, 72)} />
        <OfferCard scale="var(--u)" className="cover float absolute" style={{ ...at(1280, 392, 352, 362), transform: 'rotate(-5deg)' }} />
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-16 dk:hidden">
        <div className="mob container-page grid items-center gap-10 pt-4 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <Overline />
            <HeroTitleTag as={desktop ? 'p' : 'h1'} id={desktop ? undefined : 'hero-title'} className="mt-5 text-[clamp(2.4rem,11.5vw,4rem)] leading-[.92] font-extrabold tracking-[-0.02em] text-navy md:text-[clamp(2.6rem,5.4vw,4rem)]">
              Horários<br />Especiais.<br /><span className="tg pr-2 italic">Preços que<br />surpreendem!</span>
            </HeroTitleTag>
            <Swoosh className="ml-[38%] h-4 w-44" />
            <p className="mt-4 max-w-md text-[17px] leading-relaxed font-medium text-navy/85">{SUPPORT}</p>
            <div className="mt-7"><SearchBarMobile /></div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div aria-hidden className="absolute -right-10 top-8 bottom-10 w-[85%] rounded-[50%_0_0_50%] bg-gradient-to-br from-lime to-[var(--green-b)]" />
            <ViewportImg only="mobile" src={heroImg} alt="Mulher sorrindo enquanto usa o celular" width={543} height={882} {...{ fetchpriority: "high" }} className="relative ml-auto w-[82%] rounded-[36px] object-cover" />
            <OfferCard scale={0.62} className="float-solo absolute -bottom-6 left-0 rotate-[-5deg]" style={{ width: 220 }} />
          </div>
        </div>
        <Waves className="absolute inset-x-0 bottom-0 h-12" />
      </div>
    </section>
  );
}

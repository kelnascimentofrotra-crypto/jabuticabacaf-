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

function Pill({ big = false }: { big?: boolean }) {
  return (
    <p className={`inline-flex items-center rounded-full font-semibold text-navy ${big ? '' : 'gap-2 py-1.5 pl-1.5 pr-4'}`} style={big ? { ...fs(19.5), background: 'color-mix(in srgb, #B7FF00 22%, white)', padding: `${u(8)} ${u(24)} ${u(8)} ${u(9)}`, gap: u(14) } : { background: 'color-mix(in srgb, #B7FF00 22%, white)' }}>
      <span className="flex items-center justify-center rounded-full bg-lime text-navy" style={big ? { width: u(38), height: u(38) } : { width: 30, height: 30 }}>
        <Bolt style={big ? { width: u(20), height: u(20) } : undefined} />
      </span>
      Horários livres, preços especiais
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
        <div style={at(90, 183)}><Pill big /></div>
        <HeroTitleTag as={desktop ? 'h1' : 'p'} id={desktop ? 'hero-title' : undefined} className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(98, 238), ...fs(99, 88), letterSpacing: '-0.02em' }}>
          Seu próximo<br />horário livre<br />
          <span className="tg italic" style={{ paddingRight: u(12) }}>custa menos.</span>
        </HeroTitleTag>
        <Swoosh style={at(415, 508, 310, 28)} />
        <p className="font-semibold text-navy/85" style={{ ...at(103, 541, 640), ...fs(25.5, 32) }}>
          Encontre serviços de beleza, bem-estar e muito mais com preços especiais, perto de você.
        </p>
        <SearchBarDesktop style={at(100, 637, 650, 72)} />
        <OfferCard scale="var(--u)" className="cover float absolute" style={{ ...at(1280, 392, 352, 362), transform: 'rotate(-5deg)' }} />
      </div>

      {/* Tablet / mobile */}
      <div className="relative overflow-hidden pb-16 dk:hidden">
        <div className="mob container-page grid items-center gap-10 pt-4 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="text-sm"><Pill /></div>
            <HeroTitleTag as={desktop ? 'p' : 'h1'} id={desktop ? undefined : 'hero-title'} className="mt-5 text-[2.9rem] leading-[.9] font-extrabold tracking-[-0.02em] text-navy sm:text-[4rem]">
              Seu próximo<br />horário livre<br /><span className="tg pr-2 italic">custa menos.</span>
            </HeroTitleTag>
            <Swoosh className="ml-[38%] h-4 w-44" />
            <p className="mt-4 max-w-md text-[17px] leading-relaxed font-medium text-navy/85">Encontre serviços de beleza, bem-estar e muito mais com preços especiais, perto de você.</p>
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

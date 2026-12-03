import { useId, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImg from '@/assets/images/hero.webp';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Clock, MapPin, Search, Sparkle } from '@/components/icons';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { Waves } from '../components/Waves';

export function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputId = useId();

  // Atalho de descoberta: a busca real acontece na área do cliente (exige login).
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `${ROUTES.clientSearch}?q=${encodeURIComponent(q)}` : ROUTES.clientSearch);
  };

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 hidden size-[640px] rounded-full bg-gradient-to-br from-lime/45 via-[#5fd31d]/25 to-transparent blur-2xl md:block" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 size-[420px] rounded-full bg-electric/8 blur-3xl" />

      <div className="container-page relative grid items-center gap-10 pb-20 pt-6 md:grid-cols-[1.08fr_.92fr] md:gap-8 md:pb-28 lg:gap-14 lg:pt-10">
        <div className="relative z-10">
          <p className="eyebrow reveal is-visible normal-case tracking-normal text-sm">
            <MapPin className="text-forest" /> Lançamento em {SITE.launchCity}
          </p>
          <h1 id="hero-title" className="display mt-5 text-[2.9rem] sm:text-6xl lg:text-[4.6rem]">
            Seu próximo horário livre{' '}
            <span className="underline-swoosh text-gradient-green italic pr-1">custa menos.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink-muted sm:text-lg">
            Encontre serviços de beleza, bem-estar e muito mais com preços especiais em horários disponíveis, perto de você.
          </p>

          <form
            role="search"
            onSubmit={onSubmit}
            className="mt-8 flex flex-col gap-2 rounded-[26px] border border-navy/8 bg-white p-2 shadow-lift sm:flex-row sm:items-center sm:rounded-full md:flex-col md:items-stretch md:rounded-[26px] lg:flex-row lg:items-center lg:rounded-full"
          >
            <label htmlFor={inputId} className="flex flex-1 items-center gap-3 px-4 py-2 sm:py-0">
              <Search className="shrink-0 text-xl text-navy" />
              <span className="sr-only">O que você procura?</span>
              <input
                id={inputId}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="O que você procura?"
                autoComplete="off"
                className="h-11 w-full min-w-0 bg-transparent text-[15px] font-medium text-navy placeholder:text-navy/50 focus:outline-none"
              />
            </label>
            <span className="hidden h-8 w-px bg-navy/10 sm:block md:hidden lg:block" aria-hidden />
            <span className="flex shrink-0 items-center gap-2 whitespace-nowrap px-4 pb-1 text-sm font-semibold text-navy sm:pb-0 md:pb-1 lg:pb-0" title="Região de lançamento">
              <MapPin className="text-electric" /> {SITE.launchCity}
            </span>
            <Button type="submit" className="sm:!h-12" iconRight={<ArrowRight />}>
              Encontrar horários
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button to={ROUTES.signup} variant="dark" iconRight={<ArrowRight />}>Criar conta</Button>
            <Button to={ROUTES.signupProfessional} variant="ghost" className="underline decoration-lime decoration-[3px] underline-offset-[6px]">
              Sou profissional
            </Button>
          </div>
        </div>

        {/* Composição visual com um único card demonstrativo */}
        <div className="relative mx-auto w-full max-w-[420px] md:max-w-none">
          <div className="relative ml-auto aspect-[4/5] w-[86%] md:w-[88%] lg:w-[84%]">
            <div aria-hidden className="absolute -right-4 -top-4 bottom-8 left-8 rotate-[4deg] rounded-t-full rounded-b-[44px] bg-gradient-to-br from-lime via-[#58c91c] to-forest" />
            <img
              src={heroImg}
              alt="Mulher sorrindo enquanto usa o celular"
              width={543}
              height={882}
              fetchPriority="high"
              decoding="async"
              className="relative h-full w-full rounded-t-full rounded-b-[44px] object-cover object-top shadow-lift ring-[6px] ring-white"
            />
          </div>

          <div
            className="animate-float absolute -bottom-6 left-0 w-[230px] rounded-3xl border border-navy/8 bg-white/95 p-5 shadow-lift backdrop-blur sm:w-[250px] md:-left-6 lg:bottom-6"
            role="img"
            aria-label="Exemplo ilustrativo de um horário livre com preço especial"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-lime">
              <Sparkle /> Exemplo ilustrativo
            </span>
            <p className="mt-3 text-lg font-extrabold leading-tight">Escova + Hidratação</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-ink-muted">
              <Clock className="text-electric" /> Horário livre hoje
            </p>
            <p className="mt-3 inline-flex rounded-full bg-lime/35 px-3 py-1 text-sm font-bold text-forest">Preço especial</p>
          </div>
        </div>
      </div>

      <Waves className="absolute inset-x-0 bottom-0 h-14 sm:h-20 lg:h-24" />
    </section>
  );
}

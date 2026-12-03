import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/images/logo.webp';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Close, Menu, Search } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { at, fs, u } from '../stage';

const NAV = [
  { id: 'topo', label: 'Início' },
  { id: SECTIONS.categories, label: 'Categorias' },
  { id: SECTIONS.howItWorks, label: 'Como funciona' },
  { id: SECTIONS.professionals, label: 'Para profissionais' },
  { id: SECTIONS.faq, label: 'Ajuda' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('topo');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Cabeçalho recolhe ao rolar para baixo e volta ao rolar para cima: libera a tela inteira para cada seção.
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - last) > 6) setHidden(y > last && y > 160);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = [SECTIONS.categories, SECTIONS.howItWorks, SECTIONS.professionals, SECTIONS.benefits, SECTIONS.faq];
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === SECTIONS.benefits ? '' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    const onTop = () => window.scrollY < 200 && setActive('topo');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`seq in sticky top-0 z-50 transition-[background-color,box-shadow,translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${scrolled || open ? 'bg-snow/92 shadow-[0_1px_0_rgb(7_27_69/.06)] backdrop-blur-md' : 'bg-transparent'} ${hidden && !open ? '-translate-y-full' : ''}`}
      onFocus={() => setHidden(false)}
    >
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>

      {/* Desktop — fiel à referência */}
      <div className="stage hidden dk:block" style={{ height: u(105) }}>
        <Link to={ROUTES.home} aria-label="Vacancy — página inicial" style={at(70, 6, undefined, 100)} className="block">
          <img src={logo} alt="Vacancy — Horários livres, serviços com desconto" width={375} height={105} className="h-full w-auto" />
        </Link>
        <nav aria-label="Principal" style={at(598, 40)}>
          <ul className="flex items-center" style={{ gap: u(29) }}>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block font-semibold text-navy transition-opacity ${active === n.id ? '' : 'opacity-85 hover:opacity-100'}`}
                  style={fs(18.5, 40)}
                >
                  {n.label}
                  <span aria-hidden className={`absolute inset-x-0 rounded-full bg-lime transition-transform duration-300 ${active === n.id ? 'scale-x-100' : 'scale-x-0'}`} style={{ bottom: u(-6), height: u(4) }} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link to={ROUTES.clientSearch} aria-label="Buscar horários" style={at(1250, 38, 46, 46)} className="fx flex items-center justify-center rounded-full bg-navy/6 text-navy hover:bg-lime">
          <Search style={{ width: u(24), height: u(24) }} />
        </Link>
        <span aria-hidden style={at(1308, 46, 1.5, 32)} className="bg-navy/15" />
        <Link to={ROUTES.login} style={{ ...at(1322, 38, 116, 48), ...fs(18.5), borderWidth: u(2) }} className="fx flex items-center justify-center rounded-full border-navy font-semibold text-navy hover:bg-navy hover:text-white">
          Entrar
        </Link>
        <Link to={ROUTES.signup} style={{ ...at(1462, 38, 140, 48), ...fs(18.5) }} className="fx fx-sheen flex items-center justify-center rounded-full bg-lime font-bold text-navy shadow-[0_8px_20px_-10px_rgb(143_212_0)]">
          Criar conta
        </Link>
      </div>

      {/* Tablet / mobile */}
      <div className="container-page flex h-[72px] items-center gap-3 dk:hidden">
        <Logo className="h-12 sm:h-14" />
        <div className="ml-auto hidden items-center gap-3 sm:flex">
          <Button to={ROUTES.login} variant="outline" size="sm">Entrar</Button>
          <Button to={ROUTES.signup} size="sm">Criar conta</Button>
        </div>
        <button
          type="button"
          className="fx ml-auto inline-flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white text-2xl text-navy sm:ml-1"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="menu-mobile" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-navy/8 bg-snow dk:hidden">
        <nav aria-label="Menu" className="container-page flex flex-col py-6">
          {NAV.map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between border-b border-navy/8 py-4 text-xl font-bold text-navy transition-colors hover:text-forest"
              style={{ animation: `fade-in .35s ${i * 40}ms both` }}
            >
              {n.label}
              <span aria-hidden className="text-lime-600 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          ))}
          <div className="mt-8 grid gap-3 sm:hidden">
            <Button to={ROUTES.signup} size="lg">Criar conta</Button>
            <Button to={ROUTES.login} size="lg" variant="outline">Entrar</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}

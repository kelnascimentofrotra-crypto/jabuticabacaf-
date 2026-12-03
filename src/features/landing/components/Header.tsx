import { useEffect, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Close, Menu } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';

const NAV = [
  { id: SECTIONS.categories, label: 'Categorias' },
  { id: SECTIONS.howItWorks, label: 'Como funciona' },
  { id: SECTIONS.professionals, label: 'Para profissionais' },
  { id: SECTIONS.faq, label: 'Ajuda' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Destaca o item do menu da seção visível.
  useEffect(() => {
    const targets = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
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
    <header className={`sticky top-0 z-50 transition-[background,box-shadow] duration-300 ${scrolled || open ? 'bg-snow/90 shadow-[0_1px_0_rgb(7_27_69/.06)] backdrop-blur-md' : 'bg-transparent'}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <div className="container-page flex h-[72px] items-center gap-4 lg:h-20">
        <Logo className="h-12 sm:h-14 lg:h-[60px]" />

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:bg-lime after:transition-transform after:duration-300 ${active === n.id ? 'text-navy after:scale-x-100' : 'text-navy/75 hover:text-navy after:scale-x-0 hover:after:scale-x-100'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-3 sm:flex lg:ml-6">
          <Button to={ROUTES.login} variant="outline" size="sm">Entrar</Button>
          <Button to={ROUTES.signup} size="sm">Criar conta</Button>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white text-2xl text-navy sm:ml-2 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {/* Menu compacto para tablet/mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-navy/8 bg-snow lg:hidden"
      >
        <nav aria-label="Menu" className="container-page flex flex-col py-6">
          {NAV.map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-navy/8 py-4 text-xl font-bold text-navy"
              style={{ animation: `fade-in .35s ${i * 40}ms both` }}
            >
              {n.label}
              <span aria-hidden className="text-lime-600">→</span>
            </a>
          ))}
          <div className="mt-8 grid gap-3 sm:hidden">
            <Button to={ROUTES.signup} size="lg">Criar conta</Button>
            <Button to={ROUTES.login} size="lg" variant="outline">Entrar</Button>
          </div>
          <Button to={ROUTES.signupProfessional} variant="ghost" className="mt-4 self-start !px-0">
            Sou profissional →
          </Button>
        </nav>
      </div>
    </header>
  );
}

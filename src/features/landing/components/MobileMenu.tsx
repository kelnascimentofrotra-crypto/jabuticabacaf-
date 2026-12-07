import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { ArrowRight, ChevronDown, Close, Compass, Grid, Home, Info, Store } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { CATEGORIES } from '../data';

const ITEMS = [
  { id: 'topo', label: 'Início', Icon: Home },
  { id: SECTIONS.categories, label: 'Categorias', Icon: Grid, sub: true },
  { id: SECTIONS.howItWorks, label: 'Como funciona', Icon: Compass },
  { id: SECTIONS.professionals, label: 'Para profissionais', Icon: Store },
  { id: SECTIONS.faq, label: 'Ajuda', Icon: Info },
];

/** Fecha o menu e só então rola até a seção (com o body já destravado, a posição final fica exata). */
function goTo(e: React.MouseEvent, id: string, onClose: () => void) {
  e.preventDefault();
  onClose();
  setTimeout(() => {
    document.documentElement.classList.add('cv-off');
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (id === 'topo') window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    else {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
      // Rolagem suave longa pode terminar alguns pixels fora (layout ajustando no caminho): corrige ao final.
      const fix = () => {
        const want = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const off = el.getBoundingClientRect().top - want;
        if (Math.abs(off) > 2) window.scrollBy({ top: off, behavior: 'instant' as ScrollBehavior });
      };
      if ('onscrollend' in window) window.addEventListener('scrollend', fix, { once: true });
      else setTimeout(fix, 900);
    }
    history.replaceState(history.state, '', `#${id}`);
  }, 60);
}

/** Duração da saída (precisa casar com as transições de `.mm` em index.css). */
const EXIT_MS = 380;

/**
 * Menu mobile em tela cheia (portal no <body>): card do topo com logo + fechar, painel com ícones,
 * pílula deslizante na seção ativa, "Categorias" expansível e CTA. Entrada/saída animadas.
 */
export function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  // Monta → próximo quadro abre (dispara as transições). Fecha → anima e só então desmonta.
  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => { setMounted(false); setSubOpen(false); }, EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  if (!mounted) return null;
  return createPortal(<Panel shown={shown} onClose={onClose} active={active} subOpen={subOpen} setSubOpen={setSubOpen} />, document.body);
}

function Panel({ shown, onClose, active, subOpen, setSubOpen }: { shown: boolean; onClose: () => void; active: string; subOpen: boolean; setSubOpen: (fn: (v: boolean) => boolean) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => { if (shown) closeRef.current?.focus({ preventScroll: true }); }, [shown]);

  // Pílula de destaque desliza até o item ativo (e acompanha a abertura do submenu).
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[data-active="true"]');
      setPill(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [active]);

  return (
    <div id="menu-mobile" className="mm dk:hidden" data-state={shown ? 'open' : 'closed'} role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mm-backdrop" onClick={onClose} aria-hidden />

      <div className="mm-top">
        <Logo className="h-12" />
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar menu" className="mm-x fx ml-auto inline-flex size-12 items-center justify-center rounded-full text-[28px] text-navy">
          <Close />
        </button>
      </div>

      <nav aria-label="Menu" className="mm-panel">
        <ul ref={listRef} className="relative">
          {pill && <li aria-hidden className="mm-pill" style={{ top: pill.top, height: pill.height }} />}
          {ITEMS.map(({ id, label, Icon, sub }, k) => {
            const isActive = active === id;
            return (
              <li key={id} className="mm-item" style={{ '--k': k } as React.CSSProperties}>
                <div data-active={isActive} className="relative flex items-center">
                  <a href={`#${id}`} onClick={(e) => goTo(e, id, onClose)} aria-current={isActive ? 'true' : undefined} className="mm-link flex flex-1 items-center gap-5 rounded-[22px] px-5 py-[18px] text-[21px] font-semibold">
                    <Icon className="mm-icon size-7 shrink-0" />
                    {label}
                  </a>
                  {sub && (
                    <button type="button" aria-expanded={subOpen} aria-controls="mm-sub" aria-label={`${subOpen ? 'Recolher' : 'Expandir'} categorias`} onClick={() => setSubOpen((v) => !v)} className="mm-chev absolute right-2 inline-flex size-12 items-center justify-center rounded-full text-2xl text-navy">
                      <ChevronDown />
                    </button>
                  )}
                </div>
                {sub && (
                  <div id="mm-sub" className="mm-sub" data-open={subOpen}>
                    <div className="overflow-hidden">
                      <ul className="grid grid-cols-2 gap-2 px-2 pt-1 pb-3">
                        {CATEGORIES.map((c, j) => (
                          <li key={c.slug} style={{ '--j': j } as React.CSSProperties} className="mm-subitem">
                            <Link to={`${ROUTES.explore}?categoria=${c.slug}`} onClick={onClose} className="fx flex items-center gap-3 rounded-2xl bg-snow p-2 pr-3 text-[15px] font-semibold text-navy">
                              <img src={c.image} alt="" width={36} height={36} loading="lazy" decoding="async" className="size-9 rounded-xl object-cover" />
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mm-cta grid gap-3">
        <Link to={ROUTES.signup} onClick={onClose} className="fx fx-sheen flex h-[68px] items-center justify-center gap-4 rounded-[26px] bg-lime text-[22px] font-extrabold text-navy shadow-[0_14px_30px_-14px_rgb(143_212_0)]">
          <ArrowRight className="mm-arrow size-7" /> Criar conta grátis
        </Link>
        <Link to={ROUTES.login} onClick={onClose} className="fx flex h-14 items-center justify-center rounded-[22px] border-2 border-white/70 bg-white/10 text-lg font-bold text-white">
          Já tenho conta — Entrar
        </Link>
      </div>
    </div>
  );
}

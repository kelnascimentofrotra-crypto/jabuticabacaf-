import { Link } from 'react-router-dom';
import art from '@/assets/art/categorias.webp';
import { ArrowRight } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { CATEGORIES } from '../data';
import { at, fs, u } from '../stage';

const Y = 105; // origem: abaixo do cabeçalho da referência
const CARD_X = [70, 329, 588, 847, 1106, 1365];

export function Categories() {
  return (
    <section id={SECTIONS.categories} aria-labelledby="cat-title" className="seq relative bg-snow">
      {/* Desktop */}
      <div className="stage hidden dk:block" style={{ height: u(941 - Y) }}>
        <img src={art} alt="" aria-hidden width={2472} height={129} loading="lazy" decoding="async" className="stage-art" style={{ top: u(812 - Y) }} />
        <p className="flex items-center rounded-full font-extrabold uppercase text-navy" style={{ ...at(73, 167 - Y, undefined, 43), ...fs(17.5), paddingInline: u(18), background: 'color-mix(in srgb, #B7FF00 30%, white)' }}>
          Explore por categoria
        </p>
        <h2 id="cat-title" className="font-extrabold whitespace-nowrap text-navy" style={{ ...at(74, 222 - Y), ...fs(77, 73), letterSpacing: '-0.02em' }}>
          O que você está<br /><span className="italic" style={{ color: 'color-mix(in srgb, #071B45 82%, #087BFF)' }}>procurando?</span>
        </h2>
        <p className="font-medium text-ink-muted" style={{ ...at(74, 386 - Y), ...fs(24.5) }}>Encontre serviços e aproveite horários com preços especiais.</p>
        <Link to={ROUTES.clientSearch} className="group flex items-center font-bold whitespace-nowrap text-forest transition-colors hover:text-navy" style={{ ...at(1336, 302 - Y), ...fs(21.5), gap: u(14), right: u(72), left: 'auto', justifyContent: 'space-between', minWidth: u(264), paddingBottom: u(6), borderBottom: `${u(3)} solid #B7FF00` }}>
          Ver todas as categorias <ArrowRight className="transition-transform group-hover:translate-x-1" style={{ width: u(24), height: u(24) }} />
        </Link>
        <ul>
          {CATEGORIES.map((c, i) => (
            <li key={c.slug} style={at(CARD_X[i], 460 - Y, 239, 336)}>
              <CategoryCard c={c} desktop />
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet / mobile */}
      <div className="py-16 dk:hidden">
        <div className="mob container-page">
          <p className="inline-flex rounded-full px-4 py-2 text-xs font-extrabold uppercase text-navy" style={{ background: 'color-mix(in srgb, #B7FF00 30%, white)' }}>Explore por categoria</p>
          <h2 className="mt-4 text-[2.4rem] leading-[1.02] font-extrabold tracking-[-0.02em] text-navy sm:text-5xl">O que você está procurando?</h2>
          <p className="mt-3 text-[17px] font-medium text-ink-muted">Encontre serviços e aproveite horários com preços especiais.</p>
        </div>
        <ul className="mob container-page mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => (
            <li key={c.slug} className="w-[62%] shrink-0 snap-start sm:w-auto">
              <CategoryCard c={c} />
            </li>
          ))}
        </ul>
        <div className="mob container-page mt-6">
          <Link to={ROUTES.clientSearch} className="inline-flex items-center gap-2 border-b-[3px] border-lime pb-1 font-bold text-forest">
            Ver todas as categorias <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ c, desktop = false }: { c: (typeof CATEGORIES)[number]; desktop?: boolean }) {
  return (
    <Link
      to={`${ROUTES.clientSearch}?categoria=${c.slug}`}
      className="soft fx-card group flex h-full flex-col overflow-hidden bg-white"
      style={{ borderRadius: desktop ? u(18) : 20 }}
    >
      <div className="overflow-hidden" style={{ height: desktop ? u(250) : undefined, aspectRatio: desktop ? undefined : '239/250' }}>
        <img src={c.image} alt={c.alt} width={234} height={249} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="relative flex-1" style={desktop ? { padding: `${u(18)} ${u(15)}` } : { padding: '14px 14px 16px' }}>
        <h3 className="font-bold text-navy" style={desktop ? fs(21.5, 28) : { fontSize: 18 }}>{c.name}</h3>
        <p className="text-ink-muted" style={desktop ? { ...fs(15.5, 22), marginTop: u(2) } : { fontSize: 13 }}>{c.description}</p>
        <span aria-hidden className="absolute flex items-center justify-center rounded-full bg-lime text-navy transition-transform duration-300 group-hover:-rotate-30" style={desktop ? { right: u(16), top: u(24), width: u(33), height: u(33) } : { right: 14, top: 16, width: 30, height: 30 }}>
          <ArrowRight style={desktop ? { width: u(16), height: u(16) } : { width: 15, height: 15 }} />
        </span>
      </div>
    </Link>
  );
}

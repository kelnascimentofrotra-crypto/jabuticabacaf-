import { Link } from 'react-router-dom';
import { ArrowRight } from '@/components/icons';
import { ROUTES, SECTIONS } from '@/config/routes';
import { CATEGORIES } from '../data';
import { SectionHeader } from '../components/SectionHeader';

export function Categories() {
  return (
    <section id={SECTIONS.categories} aria-labelledby="cat-title" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="cat-title"
            eyebrow="Explore por categoria"
            title={<>O que você está <span className="text-electric">procurando?</span></>}
            description="Encontre serviços e aproveite horários com preços especiais."
          />
          <Link to={ROUTES.clientSearch} className="reveal group inline-flex shrink-0 items-center gap-2 self-start border-b-[3px] border-lime pb-1 font-bold text-navy md:self-auto">
            Ver todas as categorias <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Mobile: carrossel com scroll-snap · Tablet: 3 colunas · Desktop: 6 colunas */}
      <ul className="container-page mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-4 [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map((c, i) => (
          <li key={c.slug} className="reveal w-[64%] shrink-0 snap-start sm:w-auto" style={{ transitionDelay: `${i * 60}ms` }}>
            <Link
              to={`${ROUTES.clientSearch}?categoria=${c.slug}`}
              className="group block h-full overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-navy/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="aspect-[15/16] overflow-hidden">
                <img src={c.image} alt={c.alt} width={234} height={249} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <h3 className="text-lg font-extrabold leading-tight">{c.name}</h3>
                  <p className="mt-0.5 text-[13px] text-ink-muted">{c.description}</p>
                </div>
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime text-sm text-navy transition-transform duration-300 group-hover:rotate-[-30deg]">
                  <ArrowRight />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

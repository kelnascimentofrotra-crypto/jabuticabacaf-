import { useId, useState, useTransition, type CSSProperties, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Search } from '@/components/icons';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { fs, u } from '../stage';

/** Atalho de descoberta: leva à exploração pública (sem login). */
function useSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  // A navegação carrega a página de exploração sob demanda: o estado pendente alimenta o indicador de carregamento.
  const [pending, start] = useTransition();
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    start(() => navigate(q ? `${ROUTES.explore}?q=${encodeURIComponent(q)}` : ROUTES.explore));
  };
  return { query, setQuery, onSubmit, pending };
}

export function SearchBarDesktop({ style }: { style: CSSProperties }) {
  const { query, setQuery, onSubmit, pending } = useSearch();
  const id = useId();
  return (
    <form role="search" onSubmit={onSubmit} style={style} aria-busy={pending || undefined} className="soft flex items-center rounded-full bg-white">
      <label htmlFor={id} className="flex h-full items-center" style={{ paddingLeft: u(24), width: u(272), gap: u(12) }}>
        <Search className="shrink-0 text-navy" style={{ width: u(28), height: u(28) }} />
        <span className="sr-only">O que você procura?</span>
        <input id={id} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="O que você procura?" autoComplete="off" className="w-full bg-transparent font-medium text-navy placeholder:text-navy/75 focus:outline-none" style={fs(18.5)} />
      </label>
      <span aria-hidden className="bg-navy/20" style={{ width: u(2), height: u(36), marginLeft: u(4) }} />
      <span className="flex items-center font-bold whitespace-nowrap text-navy" style={{ ...fs(18.5), paddingLeft: u(22), gap: u(8) }}>
        <MapPin className="text-navy" style={{ width: u(26), height: u(26) }} /> {SITE.launchCity.replace(' – ', ' - ')}
      </span>
      <button type="submit" disabled={pending} className="fx fx-sheen btn-green ml-auto flex items-center justify-center rounded-full font-bold text-white" style={{ ...fs(18.5), width: u(268), height: u(66), marginRight: u(3), gap: u(10) }}>
        Encontrar oportunidades {pending ? <span className="spinner" aria-label="Carregando" /> : <ArrowRight className="transition-transform group-hover:translate-x-0.5" style={{ width: u(22), height: u(22) }} />}
      </button>
    </form>
  );
}

export function SearchBarMobile() {
  const { query, setQuery, onSubmit, pending } = useSearch();
  const id = useId();
  return (
    <form role="search" onSubmit={onSubmit} aria-busy={pending || undefined} className="soft flex flex-col gap-1 rounded-[28px] bg-white p-2">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label htmlFor={id} className="flex min-w-0 flex-1 items-center gap-3 px-4">
          <Search className="shrink-0 text-xl text-navy" />
          <span className="sr-only">O que você procura?</span>
          <input id={id} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="O que você procura?" autoComplete="off" className="h-12 w-full min-w-0 bg-transparent text-base font-medium text-navy placeholder:text-navy/70 focus:outline-none" />
        </label>
        <span className="flex items-center gap-2 border-t border-navy/10 px-4 py-3 text-[15px] font-bold whitespace-nowrap text-navy sm:border-l sm:border-t-0 sm:py-0">
          <MapPin /> {SITE.launchCity.replace(' – ', ' - ')}
        </span>
      </div>
      <button type="submit" disabled={pending} className="fx fx-sheen btn-green flex h-13 items-center justify-center gap-2 rounded-full px-7 text-base font-bold whitespace-nowrap text-white">
        Encontrar oportunidades {pending ? <span className="spinner" aria-label="Carregando" /> : <ArrowRight />}
      </button>
    </form>
  );
}

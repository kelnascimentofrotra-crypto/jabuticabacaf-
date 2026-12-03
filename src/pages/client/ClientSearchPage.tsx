import { useSearchParams } from 'react-router-dom';

/** Busca transacional do marketplace — pertence à área autenticada, não à landing. */
export default function ClientSearchPage() {
  const [params] = useSearchParams();
  return (
    <section>
      <h1 className="display text-3xl">Buscar horários</h1>
      <p className="mt-2 text-ink-muted">Termo: {params.get('q') || '—'} · Categoria: {params.get('categoria') || '—'}</p>
    </section>
  );
}

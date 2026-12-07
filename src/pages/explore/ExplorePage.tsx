import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from '@/components/icons';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { CATEGORIES } from '@/features/landing/data';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PendingCard } from '@/pages/auth/PendingCard';

/**
 * Exploração pública do marketplace: navegação livre, sem login.
 * Login/cadastro só serão exigidos ao confirmar uma reserva (ver docs/arquitetura-reserva.md).
 * Ainda não há ofertas reais publicadas: nenhuma oferta fictícia é exibida aqui.
 */
export default function ExplorePage() {
  useDocumentTitle('Encontrar oportunidades — Vacancy');
  const [params] = useSearchParams();
  const q = params.get('q')?.trim();
  const current = params.get('categoria');
  const category = CATEGORIES.find((c) => c.slug === current);
  return (
    <PendingCard
      eyebrow="Encontrar oportunidades"
      title={category ? `Oportunidades em ${category.name}` : 'Oportunidades perto de você'}
      actions={
        <>
          <Button to={ROUTES.signup} iconRight={<ArrowRight />}>Criar conta grátis</Button>
          <Button to={ROUTES.home} variant="outline">Voltar ao início</Button>
        </>
      }
    >
      {q && <p className="rounded-2xl bg-electric/8 px-4 py-3 font-medium text-navy">Você buscou por: “{q}”</p>}
      <p>Aqui você vai explorar livremente, sem precisar de conta, serviços, profissionais, estabelecimentos, preços e horários disponíveis.</p>
      <p>As primeiras ofertas serão publicadas assim que os parceiros de {SITE.launchCity} forem integrados. A conta só será pedida na hora de reservar.</p>
      <nav aria-label="Categorias" className="pt-2">
        <ul className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                to={`${ROUTES.explore}?categoria=${c.slug}`}
                aria-current={c.slug === current ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${c.slug === current ? 'border-navy bg-navy text-white' : 'border-navy/15 text-navy hover:border-navy'}`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PendingCard>
  );
}

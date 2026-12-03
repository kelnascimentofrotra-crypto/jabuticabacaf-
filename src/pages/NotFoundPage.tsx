import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/brand/Logo';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Página não encontrada — Vacancy');
  return (
    <main className="container-page flex min-h-dvh flex-col items-center justify-center gap-6 text-center">
      <Logo />
      <h1 className="display text-4xl sm:text-5xl">Página não encontrada</h1>
      <p className="text-ink-muted">O endereço acessado não existe ou foi movido.</p>
      <Button to={ROUTES.home}>Ir para o início</Button>
    </main>
  );
}

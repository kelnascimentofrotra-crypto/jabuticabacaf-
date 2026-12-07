import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from '@/components/icons';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PendingCard } from './PendingCard';

export default function LoginPage() {
  useDocumentTitle('Entrar — Vacancy');
  const [params] = useSearchParams();
  const redirect = params.get('redirect');
  return (
    <PendingCard
      eyebrow="Entrar"
      title="Acesse sua conta Vacancy"
      actions={
        <>
          <Button to={ROUTES.signup} iconRight={<ArrowRight />}>Criar conta grátis</Button>
          <Button to={ROUTES.home} variant="outline">Voltar ao início</Button>
        </>
      }
    >
      {redirect && <p className="rounded-2xl bg-electric/8 px-4 py-3 font-medium text-navy">Faça login para continuar. Explorar ofertas é livre; a conta só é pedida para reservar e acessar seu painel.</p>}
      <p>O acesso às contas está em fase final de integração. Assim que estiver disponível, você poderá entrar por aqui como cliente ou profissional.</p>
    </PendingCard>
  );
}

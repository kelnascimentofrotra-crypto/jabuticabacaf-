import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { SITE } from '@/config/site';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PendingCard } from './PendingCard';

export default function SignupPage() {
  const [params] = useSearchParams();
  const isPro = params.get('perfil') === 'profissional';
  useDocumentTitle(isPro ? 'Cadastrar meu negócio — Vacancy' : 'Criar conta — Vacancy');
  return (
    <PendingCard
      eyebrow={isPro ? 'Para profissionais' : 'Criar conta'}
      title={isPro ? 'Cadastre seu negócio na Vacancy' : 'Crie sua conta Vacancy'}
      actions={
        <>
          <Button to={isPro ? ROUTES.signup : ROUTES.signupProfessional} variant="dark">
            {isPro ? 'Sou cliente' : 'Sou profissional'}
          </Button>
          <Button to={ROUTES.home} variant="outline">Voltar ao início</Button>
        </>
      }
    >
      <p>
        {isPro
          ? 'O cadastro de parceiros é totalmente gratuito. Cadastre seu negócio e comece a apresentar seus serviços e horários disponíveis na Vacancy.'
          : 'Com sua conta você encontra serviços em horários disponíveis, reserva e paga pela plataforma.'}
      </p>
      <p>O cadastro está em fase final de integração e será liberado em breve, começando por {SITE.launchCity}.</p>
    </PendingCard>
  );
}

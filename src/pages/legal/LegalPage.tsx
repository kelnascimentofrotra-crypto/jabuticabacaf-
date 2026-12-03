import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PendingCard } from '@/pages/auth/PendingCard';

const DOCS = {
  terms: 'Termos de uso',
  privacy: 'Política de privacidade',
} as const;

export default function LegalPage({ doc }: { doc: keyof typeof DOCS }) {
  useDocumentTitle(`${DOCS[doc]} — Vacancy`);
  return (
    <PendingCard eyebrow="Documento" title={DOCS[doc]} actions={<Button to={ROUTES.home} variant="outline">Voltar ao início</Button>}>
      <p>Este documento está em elaboração e será publicado antes da abertura das contas.</p>
    </PendingCard>
  );
}

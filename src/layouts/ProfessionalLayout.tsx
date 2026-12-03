import { AppShell } from './AppShell';
import { ROUTES } from '@/config/routes';

export default function ProfessionalLayout() {
  return <AppShell area="Área do profissional" nav={[{ to: ROUTES.professional, label: 'Painel', end: true }]} />;
}

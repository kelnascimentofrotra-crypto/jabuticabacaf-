import { AppShell } from './AppShell';
import { ROUTES } from '@/config/routes';

export default function ClientLayout() {
  return <AppShell area="Área do cliente" nav={[{ to: ROUTES.client, label: 'Início', end: true }, { to: ROUTES.clientSearch, label: 'Buscar' }]} />;
}

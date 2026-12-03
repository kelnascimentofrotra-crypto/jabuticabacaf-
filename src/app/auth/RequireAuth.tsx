import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuth, type UserRole } from './AuthProvider';

/** Protege as áreas autenticadas. Visitantes anônimos são levados ao login com retorno preservado. */
export function RequireAuth({ role }: { role: UserRole }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user || user.role !== role) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`${ROUTES.login}?redirect=${redirect}`} replace />;
  }
  return <Outlet />;
}

import { Link, Outlet } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { ROUTES } from '@/config/routes';

export default function AuthLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-snow">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-lime/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -left-40 size-[520px] rounded-full bg-electric/10 blur-3xl" />
      <header className="container-page relative flex h-20 items-center justify-between">
        <Logo className="h-10 sm:h-11" />
        <Link to={ROUTES.home} className="text-sm font-semibold text-ink-muted hover:text-navy">
          ← Voltar ao início
        </Link>
      </header>
      <main id="conteudo" className="container-page relative flex flex-1 items-center justify-center py-10">
        <Outlet />
      </main>
    </div>
  );
}

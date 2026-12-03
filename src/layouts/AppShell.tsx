import { NavLink, Outlet } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';

/** Casca compartilhada das áreas autenticadas (cliente e profissional). Não é usada pela landing. */
export function AppShell({ area, nav }: { area: string; nav: { to: string; label: string; end?: boolean }[] }) {
  return (
    <div className="min-h-dvh bg-snow">
      <header className="border-b border-navy/8 bg-white">
        <div className="container-page flex h-16 items-center gap-6">
          <Logo className="h-9" />
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-bold text-lime">{area}</span>
          <nav aria-label={area} className="ml-auto flex gap-1">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm font-semibold ${isActive ? 'bg-navy text-white' : 'text-ink-muted hover:text-navy'}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="container-page py-10">
        <Outlet />
      </main>
    </div>
  );
}

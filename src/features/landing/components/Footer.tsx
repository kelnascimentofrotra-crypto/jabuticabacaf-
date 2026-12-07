import { Link } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { ROUTES, SECTIONS } from '@/config/routes';
import { SITE } from '@/config/site';

const GROUPS = [
  {
    title: 'Navegação',
    links: [
      { label: 'Início', href: '#topo' },
      { label: 'Categorias', href: `#${SECTIONS.categories}` },
      { label: 'Como funciona', href: `#${SECTIONS.howItWorks}` },
      { label: 'Para profissionais', href: `#${SECTIONS.professionals}` },
      { label: 'Perguntas frequentes', href: `#${SECTIONS.faq}` },
    ],
  },
  {
    title: 'Conta',
    links: [
      { label: 'Entrar', to: ROUTES.login },
      { label: 'Encontrar oportunidades', to: ROUTES.explore },
      { label: 'Criar conta grátis', to: ROUTES.signup },
      { label: 'Cadastrar meu negócio', to: ROUTES.signupProfessional },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de uso', to: ROUTES.terms },
      { label: 'Política de privacidade', to: ROUTES.privacy },
    ],
  },
] as const;

export function Footer() {
  const linkCls = 'inline-block py-1 text-[15px] text-white/70 transition-colors hover:text-lime';
  return (
    <footer className="relative bg-navy text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo onDark className="h-10" />
          <p className="mt-5 max-w-xs text-white/70">{SITE.tagline}</p>
          <p className="mt-2 text-sm text-white/50">Lançamento em {SITE.launchCity}.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="text-sm font-bold uppercase tracking-wider text-lime">{g.title}</h2>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    {'to' in l ? (
                      <Link to={l.to} className={linkCls}>{l.label}</Link>
                    ) : (
                      <a href={l.href} className={linkCls}>{l.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Vacancy. Todos os direitos reservados.</p>
          <p>Horários livres, serviços com desconto.</p>
        </div>
      </div>
    </footer>
  );
}

/** Rotas centralizadas. Landing pública, auth e áreas autenticadas são experiências separadas. */
export const ROUTES = {
  home: '/',
  login: '/entrar',
  signup: '/criar-conta',
  /** Exploração pública: navegação livre, sem login. */
  explore: '/explorar',
  signupProfessional: '/criar-conta?perfil=profissional',
  client: '/cliente',
  professional: '/profissional',
  terms: '/termos-de-uso',
  privacy: '/politica-de-privacidade',
} as const;

export const SECTIONS = {
  categories: 'categorias',
  howItWorks: 'como-funciona',
  professionals: 'para-profissionais',
  benefits: 'vantagens',
  faq: 'ajuda',
} as const;

export const sectionHref = (id: string) => `/#${id}`;

export const SITE = {
  name: 'Vacancy',
  tagline: 'Horários livres, serviços com desconto.',
  launchCity: 'Belém – PA',
  /** Comissão definida no modelo comercial (brief). */
  partnerCommission: '15%',
  /** Contatos oficiais ainda não definidos — preencher apenas com dados reais. */
  contact: { email: null as string | null, whatsapp: null as string | null },
  social: [] as { label: string; href: string }[],
} as const;

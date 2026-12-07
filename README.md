# Vacancy

Marketplace de horários ociosos — **horários livres, serviços com desconto.**
Este repositório contém a landing page pública e a base de arquitetura das áreas autenticadas.

## Stack
React 18 · TypeScript · Vite 6 · Tailwind CSS 4 · React Router 6

## Rodando localmente
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + build de produção em dist/
npm run preview    # serve o build
```

## Estrutura
```
src/
  app/            App, rotas, ScrollManager, auth/ (AuthProvider stub + RequireAuth)
  config/         routes.ts (rotas e âncoras), site.ts (dados institucionais)
  layouts/        AuthLayout, ClientLayout, ProfessionalLayout, AppShell
  pages/
    landing/      LandingPage (pública)
    auth/         Entrar, Criar conta (pendentes de integração)
    client/       Painel do cliente (protegido)
    professional/ Painel do profissional (protegido)
    legal/        Termos e Privacidade (em elaboração)
  features/landing/
    sections/     Hero, Categories, HowItWorks, ForProfessionals, Benefits, Faq, FinalCta
    components/   Header, Footer, SectionHeader, Waves
    data.ts       Categorias e FAQ
  components/     ui/Button, brand/Logo, icons
  hooks/          useReveal, useDocumentTitle
  styles/         index.css (tokens da marca via @theme)
```

## Três experiências separadas
| Área | Rota | Status |
|---|---|---|
| Landing pública | `/` | Implementada |
| Exploração pública (sem login) | `/explorar` | Implementada (sem ofertas reais ainda) |
| Painel do cliente | `/cliente/*` | Protegida por `RequireAuth`, aguardando auth |
| Painel do profissional | `/profissional/*` | Protegida por `RequireAuth`, aguardando auth |

A landing não contém ofertas reais, checkout ou agendamento. A busca do hero, os cards de categoria e o menu levam a `/explorar`, **pública e sem login** (`/cliente/buscar` redireciona para lá). Login/cadastro só serão exigidos ao confirmar uma reserva — ver `docs/arquitetura-reserva.md`.

Cronograma e regras de fase: `docs/roadmap.md`.

## Paleta
`#071B45` navy · `#063B35` forest · `#B7FF00` lime · `#087BFF` electric · `#F8FAF5` snow

## Deploy
É uma SPA: o servidor precisa redirecionar rotas desconhecidas para `index.html`.

import { lazy, Suspense } from 'react';
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './auth/AuthProvider';
import { RequireAuth } from './auth/RequireAuth';
import { ScrollManager } from './ScrollManager';
import { LandingPage } from '@/pages/landing/LandingPage';

// Áreas fora da landing são carregadas sob demanda para manter a página pública leve.
const AuthLayout = lazy(() => import('@/layouts/AuthLayout'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const SignupPage = lazy(() => import('@/pages/auth/SignupPage'));
const ClientLayout = lazy(() => import('@/layouts/ClientLayout'));
const ClientHomePage = lazy(() => import('@/pages/client/ClientHomePage'));
const ExplorePage = lazy(() => import('@/pages/explore/ExplorePage'));
const ProfessionalLayout = lazy(() => import('@/layouts/ProfessionalLayout'));
const ProfessionalHomePage = lazy(() => import('@/pages/professional/ProfessionalHomePage'));
const LegalPage = lazy(() => import('@/pages/legal/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// Prévia em arquivo único (artefato) não controla a URL: usa roteamento em memória.
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter;

export function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

function LegacySearchRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/explorar${search}`} replace />;
}

/** Árvore de rotas sem o Router (permite pré-renderizar a landing com StaticRouter). */
export function AppRoutes() {
  return (
      <AuthProvider>
        <ScrollManager />
        <Suspense fallback={<div className="min-h-dvh bg-snow" aria-busy="true" />}>
          <Routes>
            {/* 1. Landing pública */}
            <Route path="/" element={<LandingPage />} />

            {/* Páginas públicas (layout simples) + autenticação */}
            <Route element={<AuthLayout />}>
              {/* Exploração pública: categorias, busca e ofertas sem exigir login */}
              <Route path="/explorar" element={<ExplorePage />} />
              <Route path="/entrar" element={<LoginPage />} />
              <Route path="/criar-conta" element={<SignupPage />} />
              <Route path="/termos-de-uso" element={<LegalPage doc="terms" />} />
              <Route path="/politica-de-privacidade" element={<LegalPage doc="privacy" />} />
            </Route>

            {/* Endereço antigo da busca: agora pública */}
            <Route path="/cliente/buscar" element={<LegacySearchRedirect />} />

            {/* 2. Painel do cliente (autenticado) */}
            <Route element={<RequireAuth role="client" />}>
              <Route path="/cliente" element={<ClientLayout />}>
                <Route index element={<ClientHomePage />} />
              </Route>
            </Route>

            {/* 3. Painel do profissional (autenticado) */}
            <Route element={<RequireAuth role="professional" />}>
              <Route path="/profissional" element={<ProfessionalLayout />}>
                <Route index element={<ProfessionalHomePage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AuthProvider>
  );
}

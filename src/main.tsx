import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/styles/index.css';

const root = document.documentElement;

// Animações de entrada só quando há suporte (também definido no <head> antes da 1ª pintura).
if ('IntersectionObserver' in window) root.classList.add('motion');

// Escala do palco desktop = largura útil real (sem scrollbar) / largura da referência (1672px).
const setScale = () => root.style.setProperty('--u', `${Math.min(root.clientWidth, 1920) / 1672}px`);
setScale();
if ('ResizeObserver' in window) new ResizeObserver(setScale).observe(root);

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// HTML pré-renderizado da landing (rota "/"): hidrata. Demais rotas (o servidor devolve o mesmo index.html)
// ou build sem pré-render: descarta o HTML e renderiza do zero.
const prerendered = container.firstElementChild && location.pathname === '/';
if (prerendered) hydrateRoot(container, app);
else {
  container.textContent = '';
  createRoot(container).render(app);
  requestAnimationFrame(() => root.classList.remove('spa'));
}

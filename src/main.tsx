import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/styles/index.css';

const root = document.documentElement;

// Animações de entrada só quando há suporte; sem JS/IO o conteúdo fica visível normalmente.
if ('IntersectionObserver' in window) root.classList.add('motion');

// Escala do palco desktop = largura útil real (sem scrollbar) / largura da referência (1672px).
const setScale = () => root.style.setProperty('--u', `${Math.min(root.clientWidth, 1920) / 1672}px`);
setScale();
if ('ResizeObserver' in window) new ResizeObserver(setScale).observe(root);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

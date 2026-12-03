import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import '@/styles/index.css';

// Animações de entrada só quando há suporte; sem JS/IO o conteúdo fica visível normalmente.
if ('IntersectionObserver' in window) document.documentElement.classList.add('motion');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

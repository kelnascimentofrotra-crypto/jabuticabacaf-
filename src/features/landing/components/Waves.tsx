/** Ondas decorativas de transição (navy / verde / azul) inspiradas nas referências. */
export function Waves({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none block w-full ${flip ? '-scale-x-100' : ''} ${className}`}>
      <defs>
        <linearGradient id="wv-g" x1="0" x2="1">
          <stop offset="0" stopColor="#B7FF00" />
          <stop offset=".55" stopColor="#4CB81A" />
          <stop offset="1" stopColor="#063B35" />
        </linearGradient>
        <linearGradient id="wv-b" x1="0" x2="1">
          <stop offset="0" stopColor="#071B45" />
          <stop offset="1" stopColor="#087BFF" />
        </linearGradient>
      </defs>
      <path d="M0 70C240 30 420 20 640 52s420 58 800 6v62H0Z" fill="url(#wv-g)" opacity=".9" />
      <path d="M0 96c260-38 520-40 780-14s440 22 660-18v56H0Z" fill="url(#wv-b)" />
    </svg>
  );
}

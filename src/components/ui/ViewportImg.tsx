import type { ImgHTMLAttributes } from 'react';

/** GIF transparente 1×1: substitui a imagem fora do layout em que ela aparece (sem requisição). */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const MEDIA = { desktop: '(max-width: 73.74rem)', mobile: '(min-width: 73.75rem)' } as const;

/**
 * Imagem baixada apenas no layout em que é exibida (desktop ≥ 73.75rem / mobile abaixo).
 * Evita que o celular baixe a arte desktop (e vice-versa), mesmo com loading eager.
 */
export function ViewportImg({ only, ...img }: { only: keyof typeof MEDIA } & ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <picture className="contents">
      <source media={MEDIA[only]} srcSet={BLANK} />
      <img {...img} />
    </picture>
  );
}

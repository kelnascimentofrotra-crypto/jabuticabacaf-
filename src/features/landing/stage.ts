import type { CSSProperties } from 'react';

/** Converte px da referência (1672 px de largura) em unidade proporcional do palco desktop. */
export const u = (n: number) => `calc(${n} * var(--u))`;

/** Posição absoluta em coordenadas da referência. */
export const at = (x: number, y: number, w?: number, h?: number, extra: CSSProperties = {}): CSSProperties => ({
  position: 'absolute',
  left: u(x),
  top: u(y),
  ...(w !== undefined && { width: u(w) }),
  ...(h !== undefined && { height: u(h) }),
  ...extra,
});

/** Tipografia proporcional com piso de legibilidade. */
export const fs = (size: number, lh?: number): CSSProperties => ({
  fontSize: `max(12px, ${u(size)})`,
  ...(lh !== undefined && { lineHeight: u(lh) }),
});

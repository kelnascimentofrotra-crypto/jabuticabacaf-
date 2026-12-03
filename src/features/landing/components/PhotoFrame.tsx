/** Fotografia editorial em moldura orgânica com formas da marca ao fundo. */
export function PhotoFrame({ src, alt, width, height, className = '', priority = false, accent = 'lime' }: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean; accent?: 'lime' | 'blue' }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className={`absolute -inset-3 rotate-[-4deg] rounded-[44px] sm:-inset-4 ${accent === 'lime' ? 'bg-gradient-to-br from-lime via-[#6fd61a] to-forest' : 'bg-gradient-to-br from-electric to-navy'}`} />
      <div aria-hidden className="absolute -inset-1.5 rotate-[2deg] rounded-[40px] bg-white/70" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="relative h-full w-full rounded-[36px] object-cover shadow-lift"
      />
    </div>
  );
}

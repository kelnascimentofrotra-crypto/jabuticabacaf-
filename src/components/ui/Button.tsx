import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'dark' | 'outline' | 'ghost' | 'outline-light';
type Size = 'sm' | 'md' | 'lg';

const base =
  'fx group inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap disabled:pointer-events-none disabled:opacity-60';
const variants: Record<Variant, string> = {
  primary: 'fx-sheen bg-lime text-navy shadow-[0_8px_24px_-10px_rgb(143_212_0/.9)]',
  dark: 'bg-navy text-white hover:bg-navy-800 shadow-card',
  outline: 'border-[1.5px] border-navy/80 text-navy bg-white/60 hover:bg-navy hover:text-white',
  'outline-light': 'border-[1.5px] border-white/40 text-white hover:border-lime hover:text-lime',
  ghost: 'text-navy hover:bg-navy/5',
};
const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
};

interface Common {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
  /** Mostra indicador de carregamento (somente para operações reais). */
  loading?: boolean;
}

type AsLink = Common & { to: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'to' | 'className' | 'children'>;
type AsButton = Common & { to?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>;

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', className = '', children, iconLeft, iconRight, loading = false, ...rest } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {loading ? <span className="spinner" aria-hidden /> : iconLeft}
      <span>{children}</span>
      {iconRight && <span className="transition-transform duration-200 group-hover:translate-x-0.5">{iconRight}</span>}
    </>
  );
  if ('to' in rest && rest.to) {
    const { to, ...linkRest } = rest as AsLink;
    return (
      <Link to={to} className={cls} {...linkRest}>
        {content}
      </Link>
    );
  }
  const { type = 'button', ...btnRest } = rest as Omit<AsButton, keyof Common>;
  return (
    <button type={type} className={cls} aria-busy={loading || undefined} disabled={loading || btnRest.disabled} {...btnRest}>
      {content}
    </button>
  );
}

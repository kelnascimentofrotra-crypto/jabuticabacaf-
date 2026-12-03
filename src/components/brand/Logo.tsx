import { Link } from 'react-router-dom';
import logo from '@/assets/images/logo.webp';
import { ROUTES } from '@/config/routes';

interface LogoProps {
  className?: string;
  /** Em fundos escuros, a logo original é apresentada sobre uma placa clara para preservar cores e legibilidade. */
  onDark?: boolean;
}

export function Logo({ className = 'h-11 sm:h-12', onDark = false }: LogoProps) {
  const img = <img src={logo} alt="Vacancy — Horários livres, serviços com desconto" width={375} height={105} className={`${className} w-auto`} decoding="async" />;
  return (
    <Link to={ROUTES.home} aria-label="Vacancy — página inicial" className={`inline-flex shrink-0 ${onDark ? 'rounded-2xl bg-snow px-3 py-2' : ''}`}>
      {img}
    </Link>
  );
}

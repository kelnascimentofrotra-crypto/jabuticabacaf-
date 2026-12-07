import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from '@/components/icons';
import { ROUTES } from '@/config/routes';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="seq py-16 sm:py-20">
      <div className="mob container-page">
        <div className="relative overflow-hidden rounded-[36px] bg-navy px-6 py-14 text-center text-white sm:px-12 sm:py-20 lg:rounded-[48px]">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-electric/35 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -right-16 size-96 rounded-full bg-lime/30 blur-3xl" />
          <svg aria-hidden viewBox="0 0 60 60" className="absolute right-8 top-8 hidden size-14 text-lime sm:block">
            <path d="M8 30h12M30 8v12M14 14l8 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="relative mx-auto max-w-3xl">
            <h2 id="cta-title" className="display text-[2.3rem] sm:text-5xl lg:text-6xl">
              Seu próximo horário livre <span className="text-lime">está esperando.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">Explore ofertas perto de você sem precisar de conta. O cadastro é grátis e só é pedido na hora de reservar.</p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button to={ROUTES.signup} size="lg" className="pulse" iconRight={<ArrowRight />}>Criar conta grátis</Button>
              <Button to={ROUTES.explore} size="lg" variant="outline-light">Encontrar oportunidades</Button>
            </div>
            <p className="mt-7 text-sm text-white/70">
              Tem um negócio?{' '}
              <Link to={ROUTES.signupProfessional} className="inline-block py-1 font-bold text-lime underline-offset-4 hover:underline">
                Cadastre-se como profissional →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

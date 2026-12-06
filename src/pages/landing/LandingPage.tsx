import { useEffect } from 'react';
import { Header } from '@/features/landing/components/Header';
import { Footer } from '@/features/landing/components/Footer';
import { Hero } from '@/features/landing/sections/Hero';
import { Categories } from '@/features/landing/sections/Categories';
import { HowItWorks } from '@/features/landing/sections/HowItWorks';
import { ForProfessionals } from '@/features/landing/sections/ForProfessionals';
import { Benefits } from '@/features/landing/sections/Benefits';
import { Faq } from '@/features/landing/sections/Faq';
import { FinalCta } from '@/features/landing/sections/FinalCta';

/** Landing pública — sem ofertas reais, checkout ou agendamento. */
export function LandingPage() {
  // Dispara a sequência de entrada de cada seção quando ela entra na viewport.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.seq'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div id="topo" className="lp relative bg-white">
      <div aria-hidden className="scroll-progress" />
      <Header />
      <main id="conteudo">
        <Hero />
        <Categories />
        <HowItWorks />
        <ForProfessionals />
        <Benefits />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

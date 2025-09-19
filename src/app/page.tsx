"use client";
import { motion } from "framer-motion";

// Importar os novos componentes (assumindo que estão em ficheiros separados)
import FinalPhilosophySection from '@/components/SecFilosofia';
import FinalServicesSection from '@/components/SecServices';
import FinalComoFuncionaSection from '@/components/SecComoFunciona';
import FinalTestemunhaSection from '@/components/SecTestemunha';
import FinalCTASection from '@/components/SecCTA';

// A ilustração da secção Hero
const HeroIllustration = () => (
  <svg width="80%" viewBox="0 0 891.79 670.96" xmlns="http://www.w3.org/2000/svg">
    <g fillRule="evenodd">
      <path d="M510.64 335.33c0-36.8-29.89-66.69-66.69-66.69s-66.69 29.89-66.69 66.69 29.89 66.69 66.69 66.69 66.69-29.88 66.69-66.69z" fill="#FFDAB9"/>
      <path d="M891.8 559.18c-1.8-3.6-4.5-6.3-8.1-8.1-136.8-62.1-237.6-162.9-299.7-299.7-1.8-3.6-4.5-6.3-8.1-8.1-3.6-1.8-7.2-2.7-11.7-2.7s-8.1.9-11.7 2.7c-1.8 3.6-4.5 6.3-8.1 8.1-62.1 136.8-162.9 237.6-299.7 299.7-1.8 3.6-4.5 6.3-8.1 8.1-3.6 1.8-7.2 2.7-11.7 2.7s-8.1-.9-11.7-2.7c-1.8-3.6-4.5-6.3-8.1-8.1C85.5 500.08 0 327.58 0 134.18c0-4.5.9-8.1 2.7-11.7s4.5-6.3 8.1-8.1c3.6-1.8 7.2-2.7 11.7-2.7s8.1.9 11.7 2.7c3.6 1.8 6.3 4.5 8.1 8.1 59.4 133.2 156.6 230.4 288 288 3.6 1.8 6.3 4.5 8.1 8.1 1.8 3.6 2.7 7.2 2.7 11.7s-.9 8.1-2.7 11.7c-1.8 3.6-4.5 6.3-8.1 8.1-136.8 62.1-237.6 162.9-299.7 299.7C1.8 664.66 0 668.26 0 670.96h891.8c0-2.7-.9-6.3-2.7-8.1-1.8-1.8-4.5-4.5-5.4-4.68z" fill="#A8D8C7"/>
    </g>
  </svg>
);

export default function Home() {
  return (
    <main>
      {/* Secção Hero (Principal) */}
      <div className="aurora-background">
        <div className="content-wrapper">
          <section className="container mx-auto flex min-h-screen items-center px-6">
            <motion.div 
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-cinza-suave leading-tight">
                Nutrição que <br /> acolhe e transforma.
              </h1>
              <p className="mt-6 text-lg text-cinza-suave/80 max-w-lg font-light">
                Descubra uma relação mais leve e feliz com a comida. Agende a sua consulta e inicie uma jornada de bem-estar sem restrições.
              </p>
              <a 
                href="/contato" 
                className="mt-10 inline-block bg-pessego text-white font-bold py-4 px-8 rounded-full shadow-soft hover:shadow-soft-hover transform hover:-translate-y-1 transition-all duration-300"
              >
                Agendar a minha Consulta
              </a>
            </motion.div>
            <motion.div 
              className="hidden lg:flex w-1/2 items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <HeroIllustration />
            </motion.div>
          </section>
        </div>
      </div>

      {/* Novas secções adicionadas aqui */}
      <FinalPhilosophySection />
      <FinalServicesSection />
      <FinalComoFuncionaSection />
      <FinalTestemunhaSection />
      <FinalCTASection />
    </main>
  );
}
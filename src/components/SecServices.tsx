import Link from 'next/link';

const ServiceIcon = () => (
    <svg className="h-10 w-10 text-pessego mb-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
);

const ServiceCard = ({ title, description }: { title: string, description: string }) => (
  <div className="bg-white p-8 rounded-lg shadow-soft text-center transform hover:-translate-y-2 transition-transform duration-300">
    <ServiceIcon />
    <h3 className="text-xl font-bold text-cinza-suave mb-3">{title}</h3>
    <p className="text-cinza-suave/80 mb-6">{description}</p>
    <Link href="/servicos" className="font-bold text-pessego hover:underline">
      Saber Mais
    </Link>
  </div>
);

const ServicesSection = () => {
  return (
    <section className="py-20 bg-bege-rosado/50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-cinza-suave mb-12">
          Como posso ajudar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard 
            title="Consulta Individual"
            description="Análise completa e plano alimentar 100% personalizado para os seus objetivos."
          />
          <ServiceCard 
            title="Acompanhamento Contínuo"
            description="Apoio constante via WhatsApp e consultas de reavaliação para garantir os seus resultados."
          />
          <ServiceCard 
            title="Nutrição Específica"
            description="Planos focados em performance desportiva, condições de saúde ou fases da vida."
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection ;
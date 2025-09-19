const Step = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="flex flex-col items-center text-center md:items-start md:text-left md:flex-row gap-6">
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-pessego text-white font-bold text-2xl flex-shrink-0">
      {number}
    </div>
    <div>
      <h3 className="text-xl font-bold text-cinza-suave mb-2">{title}</h3>
      <p className="text-cinza-suave/80">{description}</p>
    </div>
  </div>
);

const ComoFuncionaSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-cinza-suave mb-16">
          A sua jornada para uma vida mais saudável
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <Step number="1" title="Agendamento" description="Marcamos a nossa primeira conversa online ou presencial, de forma simples e rápida." />
          <Step number="2" title="Consulta Inicial" description="Entendemos a fundo os seus objetivos, rotina e histórico de saúde." />
          <Step number="3" title="Plano Personalizado" description="Desenho um plano alimentar prático e delicioso, feito exclusivamente para si." />
          <Step number="4" title="Acompanhamento" description="Juntos, ajustamos o plano e celebramos cada uma das suas conquistas." />
        </div>
      </div>
    </section>
  );
};

export default ComoFuncionaSection ;
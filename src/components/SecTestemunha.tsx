const QuoteIcon = () => (
    <svg className="h-12 w-12 text-pessego/50 mb-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 2a6 6 0 00-6 6v3.586l-1.707 1.707A1 1 0 003 15h4a1 1 0 001-1V6a1 1 0 00-1-1H5a1 1 0 00-1 1v3a4 4 0 014 4h2a1 1 0 001-1v-1.586l1.293-1.293A1 1 0 0017 10h-2a4 4 0 01-4-4V3a1 1 0 00-1-1zm-1 2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
    </svg>
);

const TestimonialCard = ({ quote, name, role }: { quote: string, name: string, role: string }) => (
  <div className="bg-white p-8 rounded-lg shadow-soft">
    <QuoteIcon />
    <p className="text-cinza-suave/80 italic mb-6">"{quote}"</p>
    <p className="font-bold text-cinza-suave">{name}</p>
    <p className="text-sm text-cinza-suave/70">{role}</p>
  </div>
);

const TestemunhaSection = () => {
  return (
    <section className="py-20 bg-bege-rosado/50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-cinza-suave mb-12">
          O que os meus pacientes dizem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <TestimonialCard 
            quote="Finalmente encontrei uma nutricionista que me entende! Perdi peso sem passar fome e, o mais importante, fiz as pazes com a comida. Recomendo a todos!"
            name="Maria Silva"
            role="Advogada"
          />
          <TestimonialCard 
            quote="O plano alimentar para a minha maratona foi um divisor de águas. Tive muito mais energia e o meu tempo de recuperação melhorou drasticamente. Profissional excelente!"
            name="João Costa"
            role="Engenheiro e Atleta Amador"
          />
        </div>
      </div>
    </section>
  );
};

export default TestemunhaSection ;
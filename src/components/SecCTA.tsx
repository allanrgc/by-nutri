import Link from 'next/link';

const CTASection = () => {
  return (
    <section className="py-24 bg-verde-menta">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Pronto(a) para começar a sua transformação?
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          Agende uma consulta sem compromisso e vamos conversar sobre como posso ajudá-lo(a) a atingir os seus objetivos de saúde e bem-estar.
        </p>
        <Link href="/contato" className="bg-pessego text-white font-bold py-4 px-10 rounded-full hover:shadow-soft-hover transform hover:-translate-y-1 transition-all duration-300 text-lg">
          Agendar Consulta
        </Link>
      </div>
    </section>
  );
};

export default CTASection ;
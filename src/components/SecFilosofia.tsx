import React from 'react';
import Image from 'next/image'; // Usar o componente de imagem otimizado do Next.js

const FilosofiaSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Imagem */}
          <div className="w-full lg:w-1/3">
            <Image
              src=""
              alt="Foto profissional da nutricionista"
              width={400}
              height={500}
              className="rounded-lg shadow-soft object-cover"
            />
          </div>
          {/* Texto */}
          <div className="w-full lg:w-2/3 text-center lg:text-left">
            <h2 className="text-4xl font-bold text-cinza-suave mb-4">
              Nutrição que vai além do prato.
            </h2>
            <p className="text-lg text-cinza-suave/80 leading-relaxed">
              Acredito numa abordagem nutricional sem restrições e sem culpa. O meu objetivo é ajudá-lo(a) a construir uma relação saudável e prazerosa com a comida, focando em hábitos sustentáveis que respeitem o seu corpo e o seu estilo de vida, para resultados que duram para sempre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilosofiaSection;
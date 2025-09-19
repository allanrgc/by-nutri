import React from 'react';

// Ícone do Instagram (SVG)
const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// Ícone do WhatsApp (SVG)
const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);


const Footer = () => {
  return (
    <footer className="bg-bege-rosado text-cinza-suave/80 p-8 mt-20">
      <div className="container mx-auto">
        {/* Seção principal do rodapé */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          
          {/* Nome/Logo */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-cinza-suave">Nutri Bya</h3>
            <p className="text-sm">Nutrição com leveza e equilíbrio.</p>
          </div>

          {/* Links de Navegação */}
          {/* <div className="flex gap-8 mb-6 md:mb-0">
            <a href="#" className="hover:text-cinza-suave transition-colors">Início</a>
            <a href="#" className="hover:text-cinza-suave transition-colors">Sobre</a>
            <a href="#" className="hover:text-cinza-suave transition-colors">Serviços</a>
          </div> */}

          {/* Redes Sociais */}
          <div className="flex gap-6">
            <a href="#" aria-label="Instagram" className="hover:text-cinza-suave transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="WhatsApp" className="hover:text-cinza-suave transition-colors">
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        {/* Linha divisória e Copyright */}
        <div className="border-t border-cinza-suave/20 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Byanut. Todos os direitos reservados.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
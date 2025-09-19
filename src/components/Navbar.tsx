"use client"; // Este componente precisa de interatividade, por isso é um Client Component

import React, { useState } from 'react';
import Link from 'next/link'; // O componente otimizado do Next.js para navegação

// Ícone do menu "hambúrguer"
const MenuIcon = ({ className }: { className: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

// Ícone de "X" para fechar
const CloseIcon = ({ className }: { className: string }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Início" },
    { href: "/sobre", label: "Sobre" },
    { href: "/servicos", label: "Serviços" },
    { href: "/contato", label: "Contato" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-branco-gelo/80 backdrop-blur-lg shadow-soft">
      <nav className="container mx-auto flex items-center justify-between p-4 text-cinza-suave">
        {/* Logo/Nome */}
        <Link href="/" className="text-xl font-bold">
          Nutri Bya
        </Link>

        {/* Links de Navegação para Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-pessego transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Botão de Ação para Desktop */}
        <a href="/contato" className="hidden md:inline-block bg-pessego text-white font-bold py-2 px-5 rounded-full hover:shadow-soft-hover transform hover:-translate-y-0.5 transition-all duration-300">
          Agende sua Consulta
        </a>

        {/* Botão do Menu para Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Menu Mobile (Aparece quando isMenuOpen é true) */}
      {isMenuOpen && (
        <div className="md:hidden bg-branco-gelo p-4">
          <div className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-lg hover:text-pessego transition-colors" onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            <a href="/contato" className="mt-4 w-full text-center bg-pessego text-white font-bold py-3 px-6 rounded-full">
              Agende sua Consulta
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
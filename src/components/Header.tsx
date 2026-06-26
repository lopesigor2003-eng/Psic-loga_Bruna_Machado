/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../types';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Testemunhos', href: '#testemunhos' },
    { label: 'Contato', href: '#contato' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-rose-pastel/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex flex-col focus:outline-none"
            aria-label="Bruna Machado Psicóloga de Mulheres - Ir para o início"
          >
            <span className="font-serif text-xl sm:text-2xl font-bold text-charcoal-green tracking-wider group-hover:text-rose-pastel transition-colors duration-200 uppercase">
              Bruna Machado
            </span>
            <span className="font-sans text-[9px] sm:text-[10px] tracking-widest text-rose-pastel font-bold uppercase mt-0.5">
              Psicóloga de Mulheres
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs font-bold uppercase tracking-widest text-charcoal-green/80 hover:text-rose-pastel transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-rose-pastel after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header CTA Button */}
          <div className="hidden sm:block">
            <a
              href={CONTACT_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta de psicologia via WhatsApp"
              className="inline-flex items-center gap-2 bg-charcoal-green hover:bg-rose-pastel text-white px-5 py-3 rounded-none font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Agendar Consulta</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              type="button"
              className="text-charcoal-green hover:text-rose-pastel p-2 focus:outline-none"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white/95 backdrop-blur-lg border-b border-rose-pastel/20 shadow-lg absolute top-full left-0 right-0 py-5 px-6 animate-fade-in"
        >
          <nav className="flex flex-col space-y-4" aria-label="Navegação mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs font-bold uppercase tracking-widest text-charcoal-green/90 hover:text-rose-pastel transition-colors duration-200 py-1"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-rose-pastel/10 my-2" />
            <a
              href={CONTACT_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar consulta via WhatsApp"
              className="flex items-center justify-center gap-2 bg-charcoal-green hover:bg-rose-pastel text-white py-3.5 rounded-none font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Agende sua Consulta</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

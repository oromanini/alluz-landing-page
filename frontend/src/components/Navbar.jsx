import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://agente.alluzenergia.com.br/img/logo/alluz-horizontal.png" 
              alt="Alluz Energia"
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('beneficios')} className="text-gray-300 hover:text-yellow-400 transition-colors">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('servicos')} className="text-gray-300 hover:text-yellow-400 transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="text-gray-300 hover:text-yellow-400 transition-colors">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-gray-300 hover:text-yellow-400 transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-300 hover:text-yellow-400 transition-colors">
              FAQ
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-2.5 rounded-lg font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/50"
            >
              Orçamento Grátis
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-lg border-t border-gray-800">
          <div className="px-4 pt-2 pb-6 space-y-3">
            <button onClick={() => scrollToSection('beneficios')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition-colors">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('servicos')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition-colors">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-900 rounded-lg transition-colors">
              FAQ
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="block w-full bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold transition-colors mt-4"
            >
              Orçamento Grátis
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

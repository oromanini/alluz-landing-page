import React, { useEffect, useState } from 'react';
import { Zap, TrendingDown, Award } from 'lucide-react';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
      >
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1583345237708-add35a664d77" 
          alt="Casa com painéis solares"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black z-10"></div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Economia Real com
            <span className="block text-yellow-400 mt-2">Energia Solar</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Reduza sua conta de luz em até <span className="text-yellow-400 font-bold">95%</span> e valorize seu imóvel com energia limpa e sustentável
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={scrollToContact}
              className="group bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50 flex items-center gap-2"
            >
              <Zap className="group-hover:animate-pulse" size={24} />
              Solicitar Orçamento Grátis
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('como-funciona');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105"
            >
              Como Funciona
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all hover:scale-105">
              <TrendingDown className="text-yellow-400 mb-3 mx-auto" size={40} />
              <h3 className="text-3xl font-bold text-white mb-2">Até 95%</h3>
              <p className="text-gray-300">de economia na conta de luz</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all hover:scale-105">
              <Award className="text-yellow-400 mb-3 mx-auto" size={40} />
              <h3 className="text-3xl font-bold text-white mb-2">25 Anos</h3>
              <p className="text-gray-300">de garantia nos painéis</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all hover:scale-105">
              <Zap className="text-yellow-400 mb-3 mx-auto" size={40} />
              <h3 className="text-3xl font-bold text-white mb-2">3-5 Anos</h3>
              <p className="text-gray-300">retorno do investimento</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-yellow-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

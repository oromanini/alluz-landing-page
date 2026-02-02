import React, { useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { ctaStats } from '../data/mock';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1692611825915-0f3c9bdb257d" 
          alt="Casa moderna com energia solar"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Pronto Para Economizar
            <span className="block text-yellow-400 mt-2">Até 95% na Energia?</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Junte-se a milhares de brasileiros que já estão economizando com energia solar
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {ctaStats.map((stat, index) => (
              <div 
                key={index}
                className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
            <button 
              onClick={() => {
                const element = document.getElementById('contato');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group bg-yellow-500 hover:bg-yellow-400 text-black px-12 py-5 rounded-lg font-bold text-xl transition-all hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50 inline-flex items-center gap-3"
            >
              <Zap className="group-hover:animate-pulse" size={28} />
              Solicitar Orçamento Grátis Agora
            </button>
            <p className="text-gray-400 mt-6 text-sm">
              ⚡ Resposta em até 24 horas • 💯 Sem compromisso • 🎁 Análise gratuita
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

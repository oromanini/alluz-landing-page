import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { howItWorks } from '../data/mock';

const HowItWorks = () => {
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
    <section id="como-funciona" ref={sectionRef} className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Como <span className="text-yellow-400">Funciona?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Do primeiro contato até a economia real: um processo simples e transparente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {howItWorks.map((step, index) => (
            <div
              key={step.step}
              className={`relative ${isVisible ? 'fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Connecting Line (hidden on mobile, shown on desktop for flow) */}
              {index < howItWorks.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-yellow-400 to-transparent"></div>
              )}

              {/* Step Card */}
              <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:bg-gray-800 hover:border-yellow-500/50 transition-all hover:scale-105">
                {/* Step Number */}
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center text-black text-2xl font-bold shadow-lg shadow-yellow-500/50">
                  {step.step}
                </div>

                {/* Check Icon */}
                <div className="flex justify-end mb-4">
                  <CheckCircle className="text-yellow-400" size={28} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 mt-4">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA at bottom */}
        <div className={`text-center mt-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '600ms' }}>
          <button 
            onClick={() => {
              const element = document.getElementById('contato');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50"
          >
            Quero Começar Agora
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

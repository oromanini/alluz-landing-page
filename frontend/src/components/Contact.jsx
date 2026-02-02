import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setSubmitStatus('success');
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    
    setTimeout(() => {
      setSubmitStatus('');
    }, 5000);
  };

  return (
    <section id="contato" ref={sectionRef} className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Solicite Seu <span className="text-yellow-400">Orçamento Grátis</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Preencha o formulário e receba uma proposta personalizada em até 24 horas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nome" className="block text-gray-300 mb-2 font-medium">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">E-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="telefone" className="block text-gray-300 mb-2 font-medium">Telefone/WhatsApp</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label htmlFor="mensagem" className="block text-gray-300 mb-2 font-medium">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  placeholder="Conte-nos sobre seu projeto..."
                ></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-500/20 border border-green-500 text-green-400 px-4 py-3 rounded-lg">
                  ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/50"
              >
                Enviar Solicitação
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold text-white mb-8">Entre em Contato</h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-500/10 p-3 rounded-lg">
                    <Phone className="text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Telefone</h4>
                    <p className="text-gray-400">(11) 9 9999-9999</p>
                    <p className="text-gray-400">(11) 3000-0000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-yellow-500/10 p-3 rounded-lg">
                    <Mail className="text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">E-mail</h4>
                    <p className="text-gray-400">contato@alluzenergia.com.br</p>
                    <p className="text-gray-400">vendas@alluzenergia.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-yellow-500/10 p-3 rounded-lg">
                    <MapPin className="text-yellow-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Endereço</h4>
                    <p className="text-gray-400">Av. Paulista, 1000 - Conj. 100</p>
                    <p className="text-gray-400">São Paulo, SP - CEP 01310-100</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-white font-semibold mb-4">Siga-nos</h4>
                <div className="flex gap-4">
                  <a href="#" className="bg-gray-800 hover:bg-yellow-500 p-3 rounded-lg transition-colors">
                    <Facebook className="text-white" size={24} />
                  </a>
                  <a href="#" className="bg-gray-800 hover:bg-yellow-500 p-3 rounded-lg transition-colors">
                    <Instagram className="text-white" size={24} />
                  </a>
                  <a href="#" className="bg-gray-800 hover:bg-yellow-500 p-3 rounded-lg transition-colors">
                    <Linkedin className="text-white" size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <img 
                src="https://agente.alluzenergia.com.br/img/logo/alluz-horizontal.png" 
                alt="Alluz Energia"
                className="h-10 w-auto"
              />
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>© 2024 Alluz Energia. Todos os direitos reservados.</p>
              <p className="text-sm mt-2">Transformando luz solar em economia real</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;

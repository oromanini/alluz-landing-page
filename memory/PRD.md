# PRD - Alluz Energia Landing Page

## Original Problem Statement
Criar uma landing page dark moderna para empresa de energia solar (Alluz Energia) com elementos animados e CTAs persuasivos para conversão.

## User Personas
- **Proprietários Residenciais**: Interessados em reduzir custos de energia
- **Empresários**: Buscam economia e sustentabilidade
- **Investidores**: Querem ROI claro e garantias

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI
- **Design**: Dark theme (preto/cinza) com identidade amarela
- **Componentes**: Navbar, Hero, Benefits, Services, HowItWorks, Testimonials, FAQ, CTASection, Contact/Footer
- **Animações**: Scroll parallax, fade-in-up, hover effects
- **Assets**: 15 imagens profissionais de energia solar

## Core Requirements (Static)
1. Landing page completa com todas seções
2. Design dark moderno com amarelo como cor principal
3. Animações suaves (parallax + fade-in)
4. CTAs persuasivos focados em conversão
5. Responsivo mobile-first
6. Navegação smooth scroll
7. Formulário de contato funcional (frontend)

## What's Been Implemented (Dec 2025)
### ✅ Frontend Completo (Mock Data)
- **Navbar**: Fixo no topo, logo Alluz, menu responsivo, CTA destacado
- **Hero Section**: Background parallax, headline impactante, 2 CTAs, 3 stats cards
- **Benefits**: Grid 3x2 com 6 benefícios, ícones, animações fade-in
- **Services**: Grid 2x2 com imagens, overlay gradients, hover effects
- **How It Works**: 6 steps com numeração, connecting lines, glassmorphism
- **Testimonials**: 4 depoimentos com fotos, ratings, carousel mobile
- **FAQ**: 8 perguntas com Shadcn Accordion, smooth animations
- **CTA Section**: Stats impressionantes, CTA gigante, background image
- **Contact/Footer**: Formulário funcional (mock), info contato, social media, footer

### 📊 Mock Data (mock.js)
- 6 benefícios com ícones e descrições
- 4 serviços com imagens
- 6 etapas do processo
- 4 depoimentos de clientes
- 8 FAQs completos
- 4 estatísticas CTA

### 🎨 Design Elements
- Cores: Preto (#000), Cinza escuro (#111, #1a1a1a), Amarelo (#fbbf24, #f59e0b)
- Tipografia: System fonts, hierarquia clara
- Espaçamento: Generoso, 2-3x padding
- Glassmorphism: backdrop-blur em cards
- Animações: fade-in-up, parallax, hover scale, smooth scroll

## Prioritized Backlog

### P0 - Critical (Não implementado ainda)
- Backend API para formulário de contato
- Integração email/notificação para leads
- Analytics/tracking de conversão

### P1 - High Priority
- WhatsApp integration no CTA
- Google Maps no endereço
- Blog/recursos educativos
- Calculadora de economia solar
- Página de projetos/portfólio

### P2 - Nice to Have
- Chat ao vivo
- Vídeos explicativos
- Comparador de planos
- Sistema de agendamento
- Multi-idioma (EN/ES)
- SEO optimization
- Performance optimization

## Next Tasks
1. ✅ Criar estrutura de componentes
2. ✅ Implementar todas as seções com mock data
3. ✅ Adicionar animações e interatividade
4. ✅ Verificar responsividade e design
5. ⏭️ Desenvolver backend para formulário (se solicitado)
6. ⏭️ Integrar APIs de terceiros (WhatsApp, Maps, etc.)
7. ⏭️ Testing completo e otimizações

## Notes
- Todas as imagens são de alta qualidade do Unsplash/Pexels
- Design otimizado para conversão com psychological triggers
- CTAs estrategicamente posicionados em todas seções
- Mobile-first approach com breakpoints responsivos
- Formulário funciona no frontend (dados salvos em state, não persistidos)

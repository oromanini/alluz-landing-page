import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div className="bg-black">
      <Navbar />
      <Hero />
      <Benefits />
      <Services />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Contact />
    </div>
  );
};

export default Home;

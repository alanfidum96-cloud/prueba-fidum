
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AIChatAssistant from './components/AIChatAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <Hero />
        <Stats />
        
        <section id="servicios">
          <Services />
        </section>
        
        <section id="beneficios" className="bg-white">
          <Benefits />
        </section>
        
        <section id="experiencia" className="bg-slate-50">
          <Testimonials />
        </section>
        
        <section id="contacto">
          <ContactForm />
        </section>
      </main>

      <Footer />
      <AIChatAssistant />
    </div>
  );
};

export default App;

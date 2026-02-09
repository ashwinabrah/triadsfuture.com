import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Company from './components/Company';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import BookAppointment from './components/BookAppointment';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import Blog from './components/Blog';
import Testimonials from './components/Testimonial';
import FAQ from './components/faq';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'company', 'services', 'blog', 'portfolio', 'contact', 'book'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative bg-black text-white overflow-x-hidden">
      <AnimatedBackground />
      <Navigation activeSection={activeSection} />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="company">
          <Company />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="portfolio">
          <Portfolio />
        </section>

        <section id="blog">
         <Blog />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>  
        
        <section id="faq">
          <FAQ />
        </section>
          
        <section id="book">
          <BookAppointment />
        </section>

        <section id="contact">
          <Contact />
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default App;

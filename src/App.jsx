import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandPromise from './components/BrandPromise';
import Flavours from './components/Flavours';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="font-sans antialiased text-gray-900 selection:bg-brand-primary selection:text-white">
      <Navbar toggleMenu={toggleMenu} isMenuOpen={isMenuOpen} />
      <Hero />
      <BrandPromise />
      <Flavours />
      <About />
      <Contact />
      <Footer />

      {/* Floating CTA */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={32} />
      </a>
    </div>
  );
}

export default App;

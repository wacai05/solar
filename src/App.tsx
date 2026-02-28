import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="font-sans text-slate-900 bg-white selection:bg-primary selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Stats />
          <About />
          <Products />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

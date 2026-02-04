import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NeuralBackground from './components/NeuralBackground';
import { CONTENT } from './constants';
import { Language } from './types';

const App: React.FC = () => {
  // State for language selection (English default)
  const [lang, setLang] = useState<Language>('en');

  // Get current content based on language state
  const content = CONTENT[lang];

  return (
    <main className="min-h-screen text-white selection:bg-brand-red selection:text-white font-sans antialiased relative">
      <NeuralBackground />
      <Navbar lang={lang} setLang={setLang} content={content.nav} />
      <Hero content={content.hero} />
      <Work content={content.work} />
      <Services content={content.services} />
      <About content={content.about} />
      <Contact content={content.contact} />
      <Footer content={content.footer} />
    </main>
  );
};

export default App;
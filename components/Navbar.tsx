import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Globe } from 'lucide-react';
import { Language, Translation } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  content: Translation['nav'];
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleLang = () => {
    setLang(lang === 'en' ? 'de' : 'en');
  };

  const navLinks = [
    { name: content.home, href: '#home', id: 'home' },
    { name: content.work, href: '#work', id: 'work' },
    { name: content.services, href: '#services', id: 'services' },
    { name: content.about, href: '#about', id: 'about' },
    { name: content.contact, href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // Offset for navbar

      const sections = ['home', 'work', 'services', 'about', 'contact'];
      const current = sections.find(id => {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          return scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-4 right-4 z-50 flex justify-center pt-2 px-0 transition-transform duration-300">
      <div className="bg-brand-dark/90 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-8 shadow-2xl ring-1 ring-white/5">

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-brand-red transition-colors">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-xs font-medium transition-all uppercase tracking-wide group ${activeSection === link.id ? 'text-white' : 'text-brand-grey hover:text-white'
                }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-red transition-all duration-300 ${activeSection === link.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-50 group-hover:scale-75'}`}></span>
            </a>
          ))}
        </div>

        {/* Brand / Logo replacement for mobile mostly, but keeping clean layout */}
        <div className="md:hidden text-white font-bold text-sm tracking-widest uppercase font-display">
          Matteo
        </div>

        <div className="flex items-center gap-4">
          {/* Hire Me - Only Desktop to keep pill small */}
          <a href="#contact" className="hidden md:block text-xs font-medium text-white hover:text-brand-red transition-colors uppercase tracking-wider relative overflow-hidden group">
            <span className="relative z-10">Hire Me</span>
            <span className="absolute inset-0 bg-brand-red/10 -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
          </a>

          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 text-xs text-brand-grey hover:text-white transition-colors"
            title="Switch Language"
          >
            <Globe size={14} />
            <span className="uppercase tracking-wider">{lang}</span>
          </button>

          {/* CTA Button */}
          <a
            href="#contact"
            className="bg-white text-black hover:bg-brand-red hover:text-white border border-transparent text-[10px] font-bold py-2.5 px-5 rounded-full flex items-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,51,68,0.4)] group"
          >
            {content.bookCall}
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-brand-dark border border-white/10 rounded-2xl p-6 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-sm font-medium transition-colors uppercase ${activeSection === link.id ? 'text-white' : 'text-brand-grey hover:text-white'
                }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
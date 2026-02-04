import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Translation } from '../types';

interface HeroProps {
  content: Translation['hero'];
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">

      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center">

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-semibold tracking-tighter leading-[0.9] text-white mb-8 glow-text font-display opacity-0 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-brand-grey block md:inline">{content.titleStart} </span>
          <span className="text-white inline-block relative">
            {content.titleHighlight}
            {/* Subtle glow behind specific word */}
            <span className="absolute inset-0 blur-3xl bg-brand-red/30 -z-10 animate-pulse"></span>
          </span>
          <br className="hidden md:block" />
          <span className="text-brand-grey"> {content.titleEnd}</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl text-brand-grey text-lg md:text-xl leading-relaxed mb-10 opacity-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {content.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 items-center opacity-0 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <a href="#contact" className="px-12 py-4 rounded-full border border-brand-red/50 text-white text-lg font-medium hover:bg-brand-red/10 transition-all hover:scale-105 active:scale-95 duration-300 relative overflow-hidden group">
            <span className="relative z-10">{content.ctaSecondary}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-red/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </a>
        </div>

        {/* Trusted By Label */}
        <div className="mt-32 opacity-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <p className="text-[10px] uppercase tracking-[0.2em] text-brand-grey mb-4">
            {content.trustedBy}
          </p>
          <div className="flex items-center justify-center gap-2 text-brand-grey/50 text-xs hover:text-white transition-colors cursor-pointer group">
            <span className="flex items-center gap-2">
              Read the story <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
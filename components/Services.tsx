import React from 'react';
import { Translation } from '../types';
import { Layers, Monitor, LineChart, PenTool } from 'lucide-react';

interface ServicesProps {
  content: Translation['services'];
}

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <section id="services" className="py-24 bg-black relative">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">{content.sectionTitle}</h2>
          <p className="text-brand-grey text-lg max-w-2xl mx-auto">{content.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Brand Identity - Large Card */}
          <div className="lg:col-span-1 bg-brand-dark/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 hover:border-brand-red/30 hover:bg-brand-dark/80 transition-all duration-500 group h-full flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,51,68,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 blur-[60px] rounded-full group-hover:bg-brand-red/20 transition-colors"></div>
            <div className="relative">
              <h3 className="text-2xl font-semibold text-white mb-2 font-display">{content.items.brand.title}</h3>
              <p className="text-brand-grey text-sm mb-8 leading-relaxed">{content.items.brand.description}</p>
            </div>

            <div className="bg-black/50 rounded-2xl aspect-video border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
              <div className="absolute inset-0 bg-brand-red/5 group-hover:bg-brand-red/10 transition-colors"></div>
              <div className="text-7xl font-bold text-white/5 group-hover:text-white/10 transition-colors font-display">Aa</div>
              <div className="absolute bottom-4 left-4 bg-brand-red/10 border border-brand-red/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-brand-red flex items-center gap-1.5 shadow-lg">
                <Layers size={12} /> {content.items.brand.tag}
              </div>
            </div>
          </div>

          {/* Web Design - Large Card */}
          <div className="lg:col-span-1 bg-brand-dark/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 hover:border-brand-red/30 hover:bg-brand-dark/80 transition-all duration-500 group h-full flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,51,68,0.1)] relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 blur-[60px] rounded-full group-hover:bg-blue-500/10 transition-colors"></div>
            <div className="relative">
              <h3 className="text-2xl font-semibold text-white mb-2 font-display">{content.items.web.title}</h3>
              <p className="text-brand-grey text-sm mb-8 leading-relaxed">{content.items.web.description}</p>
            </div>

            <div className="bg-black/50 rounded-2xl aspect-video border border-white/5 flex items-center justify-center relative overflow-hidden p-6 group-hover:scale-[1.02] transition-transform duration-500">
              <div className="w-full bg-[#1a1a1a] rounded-lg p-5 border border-white/5 shadow-2xl relative z-10 group-hover:-translate-y-2 transition-transform duration-500">
                <span className="text-[10px] text-brand-red font-bold uppercase block mb-2 tracking-wider">{content.items.web.tag}</span>
                <div className="text-white font-medium text-xl leading-tight font-display">Visual Impact</div>
                <div className="flex gap-2 mt-3">
                  <div className="w-8 h-1 bg-white/20 rounded-full"></div>
                  <div className="w-4 h-1 bg-white/10 rounded-full"></div>
                </div>
              </div>
              {/* Abstract UI Elements */}
              <div className="absolute right-4 bottom-4 w-12 h-12 border-2 border-white/5 rounded-full"></div>
            </div>
          </div>

          {/* Art Direction - Tall Card */}
          <div className="lg:col-span-1 bg-brand-dark/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 hover:border-brand-red/30 hover:bg-brand-dark/80 transition-all duration-500 group h-full flex flex-col justify-between hover:shadow-[0_0_30px_rgba(255,51,68,0.1)] relative overflow-hidden">
            <div className="relative">
              <h3 className="text-2xl font-semibold text-white mb-2 font-display">{content.items.content.title}</h3>
              <p className="text-brand-grey text-sm mb-8 leading-relaxed">{content.items.content.description}</p>
            </div>

            <div className="bg-black/50 rounded-2xl aspect-square lg:aspect-auto lg:h-48 border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 w-[2px] h-16 bg-gradient-to-b from-transparent via-brand-red to-transparent opacity-50 group-hover:opacity-100 group-hover:h-24 transition-all duration-500"></div>
              <div className="pl-6">
                <div className="text-white font-bold text-2xl font-display tracking-tight">{content.items.content.tag}</div>
                <div className="text-brand-grey text-sm">Minimalist</div>
              </div>
            </div>
          </div>

          {/* Passion Card - Full Width (Replaces Strategy and Filler) */}
          <div className="lg:col-span-3 bg-brand-dark/50 backdrop-blur-sm border border-white/5 rounded-3xl p-12 hover:border-brand-red/30 transition-all duration-500 group flex items-center justify-center relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl transform translate-x-[-100%] group-hover:translate-x-[100%] duration-1000"></div>

            <div className="text-center relative z-10">
              <span className="text-brand-grey text-lg tracking-wide">Create with</span>
              <span className="text-white font-serif italic text-4xl md:text-5xl block mt-4 border-r-4 border-brand-red inline-block pr-4 animate-pulse">passion.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
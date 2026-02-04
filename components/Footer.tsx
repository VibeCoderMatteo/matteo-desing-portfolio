import React from 'react';
import { Translation } from '../types';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

interface FooterProps {
   content: Translation['footer'];
}

const Footer: React.FC<FooterProps> = ({ content }) => {
   return (
      <footer className="bg-[#020202] border-t border-white/5 pt-20 pb-10 overflow-hidden relative">
         {/* Background Glow */}
         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-red/5 blur-[100px] rounded-full pointer-events-none"></div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">

               <div className="col-span-1 md:col-span-1">
                  <div className="flex items-center gap-2 mb-6 group cursor-default">
                     <div className="w-8 h-8 bg-gradient-to-br from-brand-red to-red-800 rounded transition-transform group-hover:rotate-12 duration-500"></div>
                     <span className="text-white font-bold text-2xl tracking-tight font-display">Matteo</span>
                  </div>
                  <p className="text-brand-grey text-sm mb-6 max-w-xs leading-relaxed">
                     We offer clarity and collaboration tools to help teams effectively plan, track, and launch digital products.
                  </p>
                  <div className="flex gap-4">
                     {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                        <a key={i} href="#" className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-brand-grey hover:text-white hover:border-brand-red/50 hover:bg-brand-red/10 hover:-translate-y-1 transition-all duration-300">
                           <Icon size={18} />
                        </a>
                     ))}
                  </div>
               </div>

               <div className="col-span-1">
                  <h4 className="text-brand-red text-xs font-bold tracking-widest uppercase mb-6 font-display">Company</h4>
                  <ul className="space-y-4 text-xs text-brand-grey font-medium uppercase tracking-wide">
                     {['Home', 'About', 'Pricing', 'Contact'].map((item) => (
                        <li key={item}><a href="#" className="hover:text-white hover:underline decoration-brand-red underline-offset-4 transition-all">{item}</a></li>
                     ))}
                  </ul>
               </div>

               <div className="col-span-1">
                  <h4 className="text-brand-red text-xs font-bold tracking-widest uppercase mb-6 font-display">{content.legal}</h4>
                  <ul className="space-y-4 text-xs text-brand-grey font-medium uppercase tracking-wide">
                     <li><a href="#" className="hover:text-white hover:underline decoration-brand-red underline-offset-4 transition-all">Privacy Policy</a></li>
                     <li><a href="#" className="hover:text-white hover:underline decoration-brand-red underline-offset-4 transition-all">Terms & Conditions</a></li>
                  </ul>
               </div>
            </div>

            <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 relative">
               <p className="text-brand-grey text-xs">{content.rights}</p>
               <div className="text-[100px] md:text-[180px] font-bold text-white/5 leading-none select-none pointer-events-none font-display absolute -bottom-20 right-0 md:bg-gradient-to-t md:from-white/10 md:to-transparent md:bg-clip-text md:text-transparent">
                  CREATIVE
               </div>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
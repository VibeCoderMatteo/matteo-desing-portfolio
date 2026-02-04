import React, { useState } from 'react';
import { Translation } from '../types';
import { Plus, Minus } from 'lucide-react';

interface AboutProps {
  content: Translation['about'];
}

const About: React.FC<AboutProps> = ({ content }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="about" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Bio Section */}
          <div>
            <span className="text-brand-red text-xs font-bold tracking-widest uppercase mb-4 block">
              {content.sectionTitle}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
              {content.bioTitle}
            </h2>
            <div className="space-y-6 text-brand-grey text-lg leading-relaxed">
              {content.bioText.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            
            {/* Signature or visual element */}
            <div className="mt-12 p-6 bg-white/5 rounded-xl border border-white/10 inline-block">
                <p className="text-white font-serif italic text-xl">"Less is more."</p>
                <p className="text-brand-grey text-sm mt-2">- Matteo</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">{content.faqTitle}</h3>
            <div className="space-y-4">
              {content.faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${openFaq === index ? 'bg-white/5 border-white/20' : 'bg-transparent hover:border-white/20'}`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-white font-medium">{faq.question}</span>
                    <span className="text-brand-grey ml-4">
                      {openFaq === index ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="p-6 pt-0 text-brand-grey text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
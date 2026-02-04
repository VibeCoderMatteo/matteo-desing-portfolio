import React from 'react';
import { Translation } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface WorkProps {
  content: Translation['work'];
}

const Work: React.FC<WorkProps> = ({ content }) => {
  const projects = [
    {
      id: 1,
      title: "Neon Financial",
      category: "Fintech Interface",
      image: "https://picsum.photos/800/600?random=1"
    },
    {
      id: 2,
      title: "Aura Architecture",
      category: "Web Presence",
      image: "https://picsum.photos/800/600?random=2"
    },
    {
      id: 3,
      title: "Velocity Auto",
      category: "Brand Identity",
      image: "https://picsum.photos/800/600?random=3"
    }
  ];

  return (
    <section id="work" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tighter mb-6">
            <span className="text-white">{content.sectionTitle.split(" ")[0]} </span>
            <span className="text-brand-grey font-serif italic">{content.sectionTitle.split(" ").slice(1).join(" ")}</span>
          </h2>
          <p className="text-brand-grey text-lg max-w-2xl mx-auto">{content.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer perspective-1000">
              <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[4/3] transform transition-all duration-700 group-hover:-translate-y-2 shadow-2xl shadow-black/50 group-hover:shadow-brand-red/20 ring-1 ring-white/5 group-hover:ring-brand-red/50">
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 z-10 transition-opacity duration-500"></div>

                {/* Hover Tint */}
                <div className="absolute inset-0 bg-brand-red/10 group-hover:bg-brand-red/20 z-10 transition-colors duration-500 opacity-0 group-hover:opacity-100 mix-blend-overlay"></div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out filter grayscale group-hover:grayscale-0"
                  loading="lazy"
                />

                {/* Action Button */}
                <div className="absolute top-4 right-4 z-20 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <ArrowUpRight className="text-white group-hover:text-black transition-colors" size={24} />
                  </div>
                </div>

                {/* Bottom Info for Mobile / Quick Scan */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 md:hidden">
                  <span className="text-white text-sm font-medium uppercase tracking-wider">View Project</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-brand-red transition-colors font-display tracking-tight mb-1">{project.title}</h3>
              <p className="text-sm text-brand-grey uppercase tracking-widest font-medium">{project.category}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="text-white border-b border-brand-red pb-1 hover:text-brand-red transition-colors text-sm uppercase tracking-widest">
            {content.viewCase}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Work;
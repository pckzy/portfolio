import ProjectCardComponent from "./ProjectCardComponent";
import { projects } from "../assets/assets";

import { useRef } from "react";

const Card = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group/carousel"> {/* เปลี่ยนเป็น group/carousel */}
      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide scroll-smooth"
      >
        {projects.map((project, index) => (
          <div key={index} className="flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] snap-center">
            <ProjectCardComponent {...project} />
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => scroll('left')}
        className="absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 rounded-full bg-surface-dark/80 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-surface-dark transition-all opacity-0 group-hover/carousel:opacity-100 z-10"
      >
        <span className="material-icons text-white">chevron_left</span>
      </button>
      <button 
        onClick={() => scroll('right')}
        className="absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 rounded-full bg-surface-dark/80 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-surface-dark transition-all opacity-0 group-hover/carousel:opacity-100 z-10"
      >
        <span className="material-icons text-white">chevron_right</span>
      </button>
    </div>
  );
};

const ProjectComponent = () => {
  return (
    <section
      className="py-24 relative bg-surface-dark border-y border-gray-800 overflow-hidden"
      id="projects.json"
    >
      <div className="absolute inset-0 grid-bg opacity-30 animate-grid-move pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-surface-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-surface-dark to-transparent z-10 pointer-events-none"></div>
      <div className="absolute -left-40 top-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -right-40 bottom-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              <span className="text-primary text-xl font-mono block mb-1">
                01.
              </span>
              Selected Projects
            </h2>
            <p className="text-gray-400 max-w-2xl text-sm font-mono">
              // Exploring digital frontiers through code. Hover cards for
              details.
            </p>
          </div>
          <div className="hidden lg:flex gap-3 mt-4 md:mt-0">
            <span className="px-3 py-1 rounded-full border border-gray-700 bg-surface-lighter/50 text-xs font-mono text-gray-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Interactive
            </span>
            <span className="px-3 py-1 rounded-full border border-gray-700 bg-surface-lighter/50 text-xs font-mono text-gray-400 flex items-center gap-2">
              <span className="material-icons text-[10px]">3d_rotation</span>{" "}
              Tilt Enabled
            </span>
          </div>
        </div>
          <Card />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        </div>
      </div>
    </section>
  );
};

export default ProjectComponent;

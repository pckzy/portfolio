import React from "react";

const ProjectHeader = ({ selectedProject }: any) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    setTimeout(() => {
      const el = document.getElementById("main");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <header className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          alt="Cinematic Dashboard Preview"
          className="w-full h-full object-cover opacity-60 scale-105"
          src={selectedProject.image}
        />
        <div className="absolute inset-0 bg-background-dark/60 mix-blend-multiply"></div>
        <div className="hero-gradient absolute inset-0"></div>
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-blob mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-screen pointer-events-none"></div>
      <div className="relative z-10 glass-panel p-8 md:p-12 rounded-2xl max-w-4xl mx-4 text-center transform hover:scale-[1.01] transition-transform duration-500">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-6 uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          {selectedProject.type}
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            {selectedProject.project}
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed mb-8">
          {selectedProject.description}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {selectedProject.github && (
            <a
              className="px-8 py-3 rounded-lg bg-surface-dark border border-gray-700 text-white hover:border-primary transition-all flex items-center gap-2 group"
              href={selectedProject.github}
              target="_blank"
            >
              <i className="devicon-github-original"></i>
              Github
            </a>
          )}
          <a
            onClick={handleClick}
            className="px-8 py-3 rounded-lg bg-white text-background-dark font-bold hover:bg-gray-100 transition-all flex items-center gap-2"
            href="#"
          >
            Explore Projects
            <span className="material-icons text-sm">arrow_downward</span>
          </a>
          {selectedProject.demo && (
            <a
              className="px-8 py-3 rounded-lg bg-surface-dark border border-gray-700 text-white hover:border-primary transition-all flex items-center gap-2 group"
              href={selectedProject.demo}
              target="_blank"
            >
              Live Demo
              <span className="material-icons text-sm group-hover:rotate-45 transition-transform">
                arrow_outward
              </span>
            </a>
          )}
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
        <span className="material-icons">keyboard_double_arrow_down</span>
      </div>
    </header>
  );
};

export default ProjectHeader;

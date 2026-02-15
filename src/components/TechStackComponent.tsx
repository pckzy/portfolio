import FrontendComponent from "./FrontendComponent";
import BackendComponent from "./BackendComponent";
import DevOpsComponent from "./DevOpsComponent";

const DesignSystem = () => {
  return (
    <div className="col-span-1 md:col-span-1 glass-card rounded-2xl p-6 relative overflow-hidden group neon-glow transition-all duration-300 flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/10 to-transparent opacity-50"></div>
      <h3 className="text-sm font-bold font-mono text-gray-400 uppercase tracking-widest mb-6 z-10">
        Mobile Development
      </h3>
      <div className="relative w-32 h-32 flex items-center justify-center">
        <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.4)] z-10">
          <span className="material-icons text-purple-400">brush</span>
        </div>
        <div className="absolute inset-0 border border-dashed border-gray-700 rounded-full animate-spin-slow"></div>
        <div
          className="absolute w-full h-full animate-spin-slow"
          style={{ animationDuration: "10s" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-8 h-8 bg-surface-dark border border-gray-700 rounded-full flex items-center justify-center shadow-lg">
            <i className="devicon-supabase-plain colored"></i>
          </div>
        </div>
        <div
          className="absolute w-full h-full animate-spin-slow"
          style={{
            animationDuration: "15s",
            animationDirection: "reverse",
          }}
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-3 w-8 h-8 bg-surface-dark border border-gray-700 rounded-full flex items-center justify-center shadow-lg">
            <i className="devicon-flutter-plain colored text-sm text-white"></i>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center z-10">
        <p className="text-xs font-mono text-gray-500">Flutter • Supabase</p>
      </div>
    </div>
  );
};

const TechStackComponent = () => {
  return (
    <section
      className="py-24 relative overflow-hidden bg-background-dark grid-bg"
      id="stack.config"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              <span className="text-primary text-xl font-mono block mb-1">
                02.
              </span>
              Technology Stack
            </h2>
            <p className="text-gray-400 max-w-xl text-sm font-mono">
              // Core competencies &amp; development environment
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 border border-gray-800 rounded-full px-4 py-2 bg-surface-dark/80 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>System Operational</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-auto md:grid-rows-2 gap-6 h-auto">
          <FrontendComponent />
          <BackendComponent />
          <DevOpsComponent />
          <DesignSystem />
        </div>
      </div>
    </section>
  );
};

export default TechStackComponent;

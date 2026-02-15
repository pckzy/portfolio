import { useParams } from "react-router-dom";
import ProjectNavbar from "../components/ProjectNavbar";
import { projectInfo } from "../assets/assets";
import FooterComponent from "../components/FooterComponent";
import ProjectHeader from "../components/ProjectHeader";

function ProjectPage() {
  const { project } = useParams();
  const selectedProject = projectInfo.find((n) => n.project === project);

  return (
    <>
      <ProjectNavbar />
      <ProjectHeader selectedProject={selectedProject} />
      <main className="relative z-10">
        <section className="py-24 md:py-32 relative" id="main">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative glass-panel rounded-xl p-8 border-l-4 border-l-primary/50">
                <div className="flex gap-4 mb-6 text-primary font-mono text-sm">
                  <span>// THE_CONTEXT</span>
                  <span className="text-gray-600">
                    --------------------------
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Legacy Constraints
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {selectedProject?.legacy_constraints.header}
                </p>
                <div className="flex gap-3 text-sm font-mono text-red-400 bg-red-900/10 p-4 rounded border border-red-900/30">
                  <span className="material-icons text-base">
                    {selectedProject?.legacy_constraints.icon}
                  </span>
                  <span>{selectedProject?.legacy_constraints.body}</span>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <span className="text-9xl font-bold text-surface-lighter absolute -top-10 right-10 select-none -z-10">
                01
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                The <span className="text-primary">Challenge</span>
              </h2>
              <p className="text-xl text-gray-300 font-light leading-relaxed">
                {selectedProject?.challenge}
              </p>
              <ul className="space-y-4 text-gray-400 font-mono text-sm">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  {selectedProject?.bullet[0]}
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  {selectedProject?.bullet[1]}
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  {selectedProject?.bullet[2]}
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="py-16 bg-surface-dark border-y border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-8">
            <p className="font-mono text-sm text-gray-500 uppercase tracking-widest">
              Technologies Used
            </p>
          </div>
          <div className="marquee-container relative w-full overflow-hidden">
            <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
              <div className="flex items-center gap-16 mx-8">
                {selectedProject?.tech.map((t, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-2xl font-bold text-gray-400 grayscale hover:grayscale-0 transition-all duration-300 hover:text-white cursor-default"
                  >
                    <i className={`${t.icon} text-4xl`}></i> {t.name}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-16 mx-8">
                {selectedProject?.tech.map((t, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 text-2xl font-bold text-gray-400 grayscale hover:grayscale-0 transition-all duration-300 hover:text-white cursor-default"
                  >
                    <i className={`${t.icon} text-4xl`}></i> {t.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32 relative">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8 lg:sticky lg:top-32">
              <span className="hidden lg:block text-9xl font-bold text-surface-lighter absolute -top-10 -left-10 select-none -z-10">
                02
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                The <span className="text-purple-400">Solution</span>
              </h2>
              <p className="text-xl text-gray-300 font-light leading-relaxed">
                {selectedProject?.solution}
              </p>
              <div className="space-y-6 mt-8">
                {selectedProject?.key_feature.map((k, index) => (
                  <div key={index} className="flex gap-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-surface-lighter flex items-center justify-center border border-gray-700 ${k.color}`}
                    >
                      <span className="material-icons">{k.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">
                        {k.header}
                      </h4>
                      <p className="text-gray-400 text-sm mt-1">{k.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-full">
              <div className="glass-panel p-2 rounded-xl border border-gray-700/50 hover:border-purple-500/30 transition-colors duration-300 h-full flex items-center justify-center">
                <img
                  src={selectedProject?.img_arc}
                  className="w-full h-full object-contain rounded-lg"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterComponent />
    </>
  );
}

export default ProjectPage;

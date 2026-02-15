import pfp from "../assets/pictures/pfp.png";

const HomeComponent = () => {
  const exampleCode = `{
  name: "Sarun Manpraphan",
  role: "Software Developer",
  loc: "Bangkok, TH"
}`;

  return (
    <section
      className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden"
      id="_home.tsx"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="order-2 lg:order-1 space-y-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
              Status: Looking for an Internship
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight font-mono">
              <span className="syntax-keyword">const</span> developer = <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                "sr.pckzy_"{" "}
              </span>
              ;
            </h1>
            <div className="text-xl text-gray-500 dark:text-gray-400 font-mono h-16">
              <span className="text-primary">&gt; </span>
              <span className="typing-cursor">
                Developing end-to-end full-stack solutions.
              </span>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
              I build seamless full-stack applications by integrating scalable
              backends with intuitive frontends. Specialized in React, Node.js,
              and containerized environments.
            </p>
            <div className="flex flex-wrap gap-4 pt-4 font-mono text-sm">
              <button
                onClick={() =>
                  window.open("/Sarun-Manpraphan_CV.pdf", "_blank")
                }
                className="flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-all shadow-lg shadow-primary/25 group"
              >
                <span className="material-icons text-sm mr-2 group-hover:rotate-90 transition-transform">
                  download
                </span>
                Download Resume
              </button>
              <a
                href="https://github.com/pckzy"
                target="_blank"
                className="flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 hover:border-primary text-gray-700 dark:text-gray-300 hover:text-primary rounded-lg font-medium transition-all bg-transparent"
              >
                View Github
                <span className="material-icons text-sm ml-2">open_in_new</span>
              </a>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl"></div>
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-gray-800 bg-surface-dark shadow-2xl">
              <div className="absolute top-0 w-full h-8 bg-black/40 backdrop-blur flex items-center px-4 space-x-2 z-20">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <img
                alt="Professional portrait of a developer smiling in a modern office setting"
                className="w-full h-full object-cover hover:grayscale-0 transition-all duration-700"
                src={pfp}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
                <code className="text-sm text-green-400 font-mono whitespace-pre">
                  {exampleCode}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeComponent;

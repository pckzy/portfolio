import { backend } from "../assets/assets";

const BackendComponent = () => {
  return (
    <div className="col-span-1 md:col-span-2 glass-card rounded-2xl p-6 relative overflow-hidden group neon-glow transition-all duration-300">
      <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-colors"></div>
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <span className="material-icons text-green-400 p-2 bg-green-500/10 rounded-lg">
            dns
          </span>
          <h3 className="text-xl font-bold font-mono text-gray-100">
            Backend_Systems
          </h3>
        </div>
        <span className="text-xs font-mono text-green-400 animate-pulse">
          ● Active
        </span>
      </div>
      <div className="flex flex-wrap gap-3 relative z-10">
        {backend.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 bg-surface-dark/80 px-4 py-3 rounded-lg border border-gray-800 ${item.color[1]} transition-all cursor-default`}
          >
            <i className={`${item.icon} text-2xl ${item.color[0]}`}></i>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-200">
                {item.name}
              </span>
              <span className="text-[10px] text-gray-500 font-mono">
                {item.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BackendComponent;

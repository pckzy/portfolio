import { devops } from "../assets/assets";

const DevOpsComponent = () => {
  return (
    <div className="col-span-1 md:col-span-1 glass-card rounded-2xl p-6 relative overflow-hidden group neon-glow transition-all duration-300 flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <span className="material-icons text-orange-400 p-2 bg-orange-500/10 rounded-lg">
          build
        </span>
        <h3 className="text-lg font-bold font-mono text-gray-100">
          DevOps_Kit
        </h3>
      </div>
      <div className="space-y-4 flex-grow">
        {devops.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between group/tool"
          >
            <div className="flex items-center gap-3">
              <i className={`${item.icon} text-xl ${item.color.icon}`}></i>
              <span className="text-sm text-gray-300 font-mono group-hover/tool:text-white">
                {item.name}
              </span>
            </div>
            <span
              className={`h-1.5 w-1.5 rounded-full ${item.color.dot}`}
            ></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DevOpsComponent;

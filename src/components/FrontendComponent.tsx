import { frontend } from "../assets/assets";

const FrontendComponent = () => {
  return (
    <div className="col-span-1 md:col-span-2 md:row-span-2 glass-card rounded-2xl p-8 relative overflow-hidden group neon-glow transition-all duration-300">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <i className="devicon-react-original text-9xl"></i>
      </div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <span className="material-icons text-blue-400 p-2 bg-blue-500/10 rounded-lg">
            desktop_mac
          </span>
          <h3 className="text-xl font-bold font-mono text-gray-100">
            Frontend_Engineering
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4 flex-grow">
          {frontend.map((item, index) => (
            <div
              key={index}
              className={`bg-surface-dark/60 rounded-xl p-4 border border-white/5 ${item.color.hover} transition-colors flex flex-col justify-between group/item`}
            >
              <div className="flex justify-between items-start mb-2">
                <i
                  className={`${item.icon} text-3xl ${item.color.icon} group-hover/item:animate-spin-slow`}
                ></i>
                <span className="text-[10px] font-mono text-gray-500 border border-gray-700 px-1.5 rounded">
                  {item.note}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-gray-200">{item.name}</h4>
                <div className="w-full bg-gray-800 h-1 mt-2 rounded-full overflow-hidden">
                  <div
                    className={`${item.color.level} h-full ${item.level}`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FrontendComponent;

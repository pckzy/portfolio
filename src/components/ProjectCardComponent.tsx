import { Link } from "react-router-dom";

interface ICardProps {
  project: string;
  name: string;
  type: string;
  description: string;
  version: string;
  image: any;
  techs: string[];
}

const ProjectCardComponent = ({
  project,
  name,
  type,
  description,
  version,
  image,
  techs,
}: ICardProps) => {
  return (
    <div className="project-card-container h-[420px] group"> {/* ย้าย group มาที่นี่ */}
      <div className="project-card-inner relative w-full h-full rounded-2xl overflow-hidden bg-surface-lighter/40 border border-white/5 backdrop-blur-sm">
        <div className="absolute inset-0">
          <img
            alt="Dashboard interface displaying data analytics charts and graphs"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            src={image}
          />
          <div className="absolute inset-0 bg-background-dark/20 group-hover:bg-background-dark/40 transition-colors duration-300"></div>
        </div>
        <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-16 group-hover:translate-y-0 transition-transform duration-500 ease-out project-overlay">
          <div className="mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
            <div className="flex justify-between items-center mb-1">
              <span className="text-primary font-mono text-xs tracking-wider uppercase">
                {type}
              </span>
              <span className="text-gray-400 font-mono text-[10px]">
                {version}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
              {name}
            </h3>
            <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 mb-4">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150 transform translate-y-4 group-hover:translate-y-0">
            {techs.map((tech, index) => (
              <img key={index} src={tech} alt="" />
            ))}
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 transform translate-y-4 group-hover:translate-y-0">
            <Link
              to={`/projects/${project}`}
              className="w-full py-3 bg-white/10 hover:bg-primary/90 text-white border border-white/20 hover:border-primary backdrop-blur-md rounded-lg font-mono text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(43,140,238,0.4)] flex items-center justify-center gap-2 group/btn"
            >
              <span>View Project</span>
              <span className="material-icons text-sm group-hover/btn:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-dark/50 backdrop-blur border border-white/10 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
          <span className="material-icons text-gray-400 text-sm">
            open_in_full
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCardComponent;
import { Link, useParams, useNavigate } from "react-router-dom";

const ProjectNavbar = () => {
  const { project } = useParams();
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById("projects.json");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background-dark/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="material-icons text-primary text-xl">
              terminal
            </span>
            <span className="font-bold text-lg tracking-tight font-mono">
              ~/portfolio
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-2 font-mono text-sm text-gray-500">
            <button
              onClick={goToProjects}
              className="hover:text-primary transition-colors"
            >
              projects
            </button>
            <span>/</span>
            <span className="text-white bg-surface-lighter px-2 py-1 rounded border border-gray-700">
              {project}.md
            </span>
          </div>
          <div className="hidden md:flex space-x-1 font-mono">
            <Link
              to={`/`}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              _home.jsx
            </Link>
            <a
              className="px-4 py-2 rounded-lg text-sm font-medium text-primary bg-primary/10 transition-colors"
              href=""
            >
              projects.json
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button className="text-gray-400 hover:text-white focus:outline-none">
              <span className="material-icons">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default ProjectNavbar;

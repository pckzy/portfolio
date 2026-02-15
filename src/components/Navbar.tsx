import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface INavItemProps {
  name: string;
  selected: boolean;
  onClick: () => void;
}

const NavItem = ({ name, selected, onClick }: INavItemProps) => {
  const navigate = useNavigate();

  const styled = !selected
    ? "text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary hover:bg-primary/10 transition-colors"
    : "text-white bg-primary hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick();

    navigate("/");

    setTimeout(() => {
      const el = document.getElementById(name);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <a
      onClick={handleClick}
      href="#"
      className={`px-4 py-2 rounded-lg text-sm font-medium ${styled}`}
    >
      {name}
    </a>
  );
};

const Navbar = () => {
  const [active, setActive] = useState("_home.tsx");
  const navItems = ["_home.tsx", "projects.json", "stack.config", "certs.log"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.8 },
    );

    navItems.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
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
          <div className="hidden md:flex space-x-1 font-mono">
            {navItems.map((item, index) => (
              <NavItem
                key={index}
                name={item}
                selected={active === `${item}`}
                onClick={() => setActive(item)}
              />
            ))}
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

export default Navbar;

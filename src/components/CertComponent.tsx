import CertCardComponent from "./CertCardComponent";
import { certs } from "../assets/assets";

const CertComponent = () => {
  return (
    <section
      className="py-24 bg-background-dark/50 border-b border-gray-800 overflow-hidden"
      id="certs.log"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              <span className="text-primary text-xl font-mono block mb-1">
                03.
              </span>
              Learning Achievements
            </h2>
            <p className="text-gray-400 max-w-xl text-sm font-mono">
              // Validated skills &amp; academic excellence
            </p>
          </div>
        </div>
        <div className="relative group">
          <div className="flex gap-6 overflow-x-auto hide-scroll snap-x snap-mandatory pb-8 cursor-grab active:cursor-grabbing">
            {certs.map((c, index) => (
                <CertCardComponent key={index} certs={c}/>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertComponent;

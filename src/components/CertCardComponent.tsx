const CertCardComponent = ({ certs }: any) => {
  return (
    <div className="cert-card glass-card rounded-2xl p-5 group/card neon-glow snap-center flex flex-col">
      <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 relative border border-white/5">
        <img
          alt="AWS Certified Solutions Architect"
          className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
          src={certs.img}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
      </div>

      <div className="flex flex-col flex-1 justify-between">
        <h3 className="text-lg font-bold text-gray-100 font-mono leading-tight pb-2">
          {certs.name}
        </h3>
        <div className="flex items-center gap-2 mt-auto pt-3 border-t border-white/5 group-hover/card:border-primary/20 transition-colors duration-300">
          <span className="material-icons text-gray-500 text-sm group-hover/card:text-primary transition-colors duration-300">
            event
          </span>
          <p className="text-xs text-gray-400 font-mono group-hover/card:text-gray-300 transition-colors duration-300">
            Issued: {certs.issued}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CertCardComponent;

const technologies = [
  { name: "React", file: "react.svg" },
  { name: "Node.js", file: "nodejs.svg" },
  { name: "Express", file: "expressjs.svg" },
  { name: "MongoDB", file: "mongodb.svg" },
  { name: "TypeScript", file: "typescript.svg" },
  { name: "Next.js", file: "nextjs.svg" },
  { name: "Tailwind CSS", file: "tailwindcss.svg" },
  { name: "Docker", file: "docker.svg" },
  { name: "GitHub", file: "github.svg" },
  { name: "Figma", file: "figma.svg" },
];

function TechStackStrip() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[.22em] text-[#8b3dff]">Our toolkit</span>
          <h2 className="font-heading mt-4 text-3xl font-extrabold text-[#171542] sm:text-4xl">
            The right tools for <span className="bg-gradient-to-r from-[#4200b0] to-[#ff3d9a] bg-clip-text text-transparent">the right solution.</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            We work with a modern, adaptable technology ecosystem to build
            responsive websites, scalable applications, and useful digital products.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {technologies.map((tech) => (
            <div key={tech.name} className="group flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#8b3dff]/30 hover:shadow-lg hover:shadow-[#4200b0]/5">
              <img
                src={`/src/assets/technology/${tech.file}`}
                alt={`${tech.name} logo`}
                className="h-9 w-9 object-contain transition duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <span className="text-center text-xs font-bold text-slate-600">{tech.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Technology choices are made around project requirements and long-term maintainability.
        </p>
      </div>
    </section>
  );
}

export default TechStackStrip;

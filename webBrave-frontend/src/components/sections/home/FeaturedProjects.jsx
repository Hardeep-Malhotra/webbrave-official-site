// import saasImage from "../../../assets/images/01-saas-dashboard.png";
// import ecommerceImage from "../../../assets/images/02-ecommerce-store.png";
// import hospitalImage from "../../../assets/images/03-hospital-management.png";
// import schoolImage from "../../../assets/images/06-school-management.png";

// const projects = [
//   { type: "SaaS Platform & Brand", title: "FinFlow Analytics Dashboard", description: "Next-generation financial operations platform with real-time telemetry and cross-border settlement.", image: saasImage, size: "lg:col-span-2", imageHeight: "h-52" },
//   { type: "E-Commerce", title: "Aura Minimalist Living", description: "Headless lifestyle store with ultra-fluid cart interactions and sub-500ms loads.", image: ecommerceImage, size: "", imageHeight: "h-44" },
//   { type: "Web App", title: "Nova Health Portal", description: "Patient communications web application with dynamic telemetry.", image: hospitalImage, size: "", imageHeight: "h-40" },
//   { type: "Agency & Academy", title: "WebBrave Learning Hub", description: "Interactive learning portal with student progress milestones and curriculum dashboard.", image: schoolImage, size: "lg:col-span-2", imageHeight: "h-40" },
// ];

const projects = [
  { type: "SaaS Platform & Brand", title: "FinFlow Analytics Dashboard", description: "Next-generation financial operations platform with real-time telemetry and cross-border settlement.",  size: "lg:col-span-2", imageHeight: "h-52" },
  { type: "E-Commerce", title: "Aura Minimalist Living", description: "Headless lifestyle store with ultra-fluid cart interactions and sub-500ms loads.", size: "", imageHeight: "h-44" },
  { type: "Web App", title: "Nova Health Portal", description: "Patient communications web application with dynamic telemetry.", size: "", imageHeight: "h-40" },
  { type: "Agency & Academy", title: "WebBrave Learning Hub", description: "Interactive learning portal with student progress milestones and curriculum dashboard.",  size: "lg:col-span-2", imageHeight: "h-40" },
];
export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative bg-[#FCF8FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div><span className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-[#710FE5]">— Selected Work</span><h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Featured Projects</h2></div>
          <a href="/services" className="hidden items-center gap-2 text-sm font-semibold text-[#4200B0] transition hover:text-[#710FE5] sm:inline-flex">View Archive <span>↗</span></a>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.title} className={`group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#14123F] p-7 shadow-xl md:p-8 ${project.size}`}>
              <div className={`pointer-events-none absolute inset-0 opacity-20 ${index % 2 ? "bg-gradient-to-b from-[#8B3DFF] to-transparent" : "bg-gradient-to-tr from-[#5B21D9] via-transparent to-[#FF3D9A]"}`} />
              <div className="relative z-10">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#E8DEFF] backdrop-blur-sm">{project.type}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition group-hover:scale-105 group-hover:bg-white/20">↗</span>
                </div>
                <h3 className="max-w-md font-heading text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-[#E2DFFF]/80">{project.description}</p>
              </div>
              <div className={`relative z-10 mt-7 overflow-hidden rounded-2xl border border-white/15 ${project.imageHeight}`}>
                <img src={project.image} alt={`${project.title} project preview`} className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center"><a href="/services" className="inline-flex items-center gap-2 rounded-full border border-[#CAC3D8] bg-white px-8 py-3.5 text-sm font-semibold text-[#171542] shadow-sm transition hover:border-[#4200B0] hover:bg-[#F5F2FF] hover:text-[#4200B0]">View All Projects <span>↓</span></a></div>
      </div>
    </section>
  );
}

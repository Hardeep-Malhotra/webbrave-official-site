const services = [
  {
    number: "01", icon: "language", category: "Enterprise Frontend", title: "Business Websites",
    description: "Custom high-converting corporate sites, headless architecture, ultrafast performance, and SEO dominance built to turn casual visitors into loyal enterprise clients.",
    tags: ["Next.js / React", "Headless CMS", "Core Web Vitals", "Responsive"],
  },
  {
    number: "02", icon: "shopping_cart", category: "Omnichannel Commerce", title: "E-Commerce Platforms",
    description: "Revenue-focused online stores engineered for high-concurrency checkouts, seamless catalog management, multi-currency routing, and instant checkout speed.",
    tags: ["Shopify & Headless", "Stripe / Payments", "Inventory Sync", "Optimized Checkout"],
  },
  {
    number: "03", icon: "dashboard", category: "Scalable Architecture", title: "Web Apps & SaaS",
    description: "Robust web applications and SaaS platforms with secure authentication, role-based access, real-time workflows, and scalable backend architecture.",
    tags: ["React / Next.js", "Node.js APIs", "MongoDB / SQL", "Real-time Systems"],
  },
  {
    number: "04", icon: "design_services", category: "Product Experience", title: "UI/UX Design",
    description: "Research-backed product experiences, intuitive user journeys, and consistent design systems that make complex digital products feel effortless.",
    tags: ["Figma", "Design Systems", "Prototyping", "User Research"],
  },
  {
    number: "05", icon: "auto_awesome", category: "Intelligent Systems", title: "AI Features & Automations",
    description: "Practical AI integrations that streamline operations, surface useful insights, and connect intelligent workflows with your existing digital products.",
    tags: ["LLM Integration", "AI Chatbots", "Workflow Automation", "RAG Systems"],
  },
  {
    number: "06", icon: "shield", category: "Reliability Engineering", title: "Care & Maintenance",
    description: "Proactive maintenance, performance tuning, security updates, monitoring, and dependable technical support to keep your digital products healthy.",
    tags: ["Bug Fixes", "Security Updates", "Speed Optimization", "Monitoring"],
  },
];

export default function ServicesGrid() {
  return (
    <section className="border-y border-[#e8e5f5] bg-[#f5f2ff] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#4200b0]">— Architectural Solutions</p>
            <h2 className="font-heading max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#171542] sm:text-4xl">
              Engineered For Modern Business Dominance
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-[#494455]">
            Explore specialized digital capabilities fine-tuned for high-growth enterprises and ambitious venture-backed ventures.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <article key={service.number} className="group relative flex flex-col justify-between rounded-2xl border border-[#e8e5f5] bg-white p-7 shadow-[0_4px_20px_-2px_rgba(20,18,63,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(20,18,63,0.10)] sm:p-8">
              <span className="pointer-events-none absolute right-6 top-5 select-none font-heading text-5xl font-extrabold text-[#ede9fe] transition-colors group-hover:text-[#cdbdff]">{service.number}</span>
              <div>
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f5f2ff] text-[#5b21d9] transition-colors duration-300 group-hover:bg-[#5b21d9] group-hover:text-white">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <span className="mb-3 inline-block rounded-full bg-[#efebff] px-3 py-1 text-xs font-semibold text-[#4200b0]">{service.category}</span>
                <h3 className="font-heading mb-3 text-lg font-bold text-[#171542]">{service.title}</h3>
                <p className="mb-6 text-sm leading-6 text-[#494455] sm:text-base">{service.description}</p>
                <div className="mb-8 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#e8e5f5] bg-[#f5f2ff] px-3 py-1 text-xs font-semibold text-[#5b21d9]">{tag}</span>
                  ))}
                </div>
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[#710fe5] transition-colors hover:text-[#ff3d9a]">
                Explore Service <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

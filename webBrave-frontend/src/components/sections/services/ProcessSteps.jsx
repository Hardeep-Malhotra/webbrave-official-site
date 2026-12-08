const steps = [
  { number: "01", icon: "search", title: "Discover", description: "Technical feasibility workshops, user persona mapping, system architecture roadmapping, and key business KPI alignment." },
  { number: "02", icon: "architecture", title: "Architecture & Design", description: "Figma wireframes, design token validation, micro-interaction mockups, database schemas, and rigid API contracts." },
  { number: "03", icon: "integration_instructions", title: "Agile Build", description: "Sprint-based clean code execution, test-driven microservices, continuous CI/CD integration, and rigorous multi-device QA." },
  { number: "04", icon: "rocket_launch", title: "Deploy & Scale", description: "Edge CDN propagation, security penetration audits, analytics telemetry configuration, and zero-downtime production cutover." },
];

export default function ProcessSteps() {
  return (
    <section className="border-t border-[#e8e5f5] bg-[#f5f2ff] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center sm:mb-20">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#4200b0]">— Our Proven Method</p>
          <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">From Concept to Flawless Production</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#494455]">
            A disciplined, battle-tested engineering pipeline ensuring transparent timelines, predictable budgets, and zero launch surprises.
          </p>
        </div>
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-12 right-12 top-12 -z-0 hidden border-t-2 border-dashed border-[#cac3d8] lg:block" />
          {steps.map((step) => (
            <article key={step.number} className="relative z-10 rounded-2xl border border-[#e8e5f5] bg-white p-6 shadow-[0_4px_20px_-2px_rgba(20,18,63,0.04)] transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8b3dff] to-[#ff3d9a] text-white shadow-sm">
                  <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                </div>
                <span className="font-heading text-3xl font-extrabold text-[#ede9fe]">{step.number}</span>
              </div>
              <h3 className="font-heading mb-2 text-lg font-bold text-[#171542]">{step.title}</h3>
              <p className="text-sm leading-6 text-[#494455]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

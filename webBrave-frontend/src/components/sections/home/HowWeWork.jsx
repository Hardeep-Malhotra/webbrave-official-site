const steps = [
  { number: "01", icon: "◎", title: "Discuss", text: "In-depth scoping, target architecture definition, KPIs, and clear timeline milestone mapping.", color: "text-[#4200B0]" },
  { number: "02", icon: "✎", title: "Design", text: "Interactive Figma wireframes, robust design tokens, and user journey stress-testing before code.", color: "text-[#710FE5]" },
  { number: "03", icon: "⌘", title: "Build", text: "Clean component-driven development, automated CI/CD pipelines, and rigorous cross-browser QA.", color: "text-[#FF3D9A]" },
  { number: "04", icon: "↗", title: "Launch", text: "Global edge CDN propagation, technical SEO audit, stakeholder handoff, and ongoing support.", color: "text-amber-500" },
];

export default function HowWeWork() {
  return (
    <section className="relative bg-[#F5F2FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-[#710FE5]">— Our Process</span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-[#171542] sm:text-4xl">How We Work</h2>
          <p className="text-base leading-7 text-[#494455]">A streamlined, sprint-based delivery cycle that turns complex technical requirements into frictionless, reliable execution.</p>
        </div>
        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-12 right-12 top-16 -z-0 hidden border-t-2 border-dashed border-[#5B21D9]/30 lg:block" />
          {steps.map((step) => (
            <article key={step.number} className="relative z-10 rounded-[24px] border border-[#E8E5F5] bg-white p-8 shadow-sm transition hover:shadow-md">
              <span className="absolute right-6 top-4 select-none font-heading text-5xl font-extrabold text-[#EDE9FE]">{step.number}</span>
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F2FF] text-3xl shadow-[0_0_16px_rgba(91,33,217,0.12)] ${step.color}`}>{step.icon}</div>
              <h3 className="mb-2 font-heading text-xl font-bold text-[#171542]">{step.title}</h3>
              <p className="text-sm leading-6 text-[#494455]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

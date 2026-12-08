import { useState } from "react";

const packages = [
  {
    goal: "Launch a New Startup", tag: "Startup Accelerated", title: "Venture Launchpad & Scalable MVP",
    duration: "4–6 Weeks Sprint",
    description: "High-conversion marketing front-end integrated with cloud-ready web app architecture and rapid 4-week prototype delivery to test market traction without engineering debt.",
    deliverables: ["Custom Figma Design System", "Next.js / Tailwind Production Build", "Supabase / PostgreSQL Auth & Data", "Stripe Subscription Billing", "30-Day Post-Launch Hypercare & DevOps Handover"],
    team: "Dedicated 3-Engineer Pod • Senior Solutions Architect Led",
  },
  {
    goal: "Scale E-Commerce Sales", tag: "Commerce Growth", title: "Conversion Commerce Engine",
    duration: "6–8 Weeks Sprint",
    description: "A revenue-focused commerce experience with optimized product discovery, reliable checkout flows, inventory integrations, and analytics designed to improve conversion and retention.",
    deliverables: ["Conversion-focused storefront UX", "Headless commerce architecture", "Secure payment integration", "Inventory and order workflows", "Post-launch performance review"],
    team: "Dedicated Commerce Pod • Product & Engineering Led",
  },
  {
    goal: "Modernize Legacy Software", tag: "Modernization Path", title: "Legacy-to-Modern Transformation",
    duration: "8–12 Weeks Roadmap",
    description: "A phased modernization plan that reduces technical debt, improves system reliability, and moves critical workflows toward a secure, maintainable architecture.",
    deliverables: ["Architecture and codebase audit", "Modern UI and component system", "API and database modernization", "Automated testing foundation", "Deployment and migration plan"],
    team: "Architecture Lead • Full-Stack Engineering Team",
  },
  {
    goal: "Integrate AI Automation", tag: "Intelligence Upgrade", title: "AI Workflow Accelerator",
    duration: "4–8 Weeks Sprint",
    description: "Useful AI capabilities connected to your business workflows, with clear evaluation, secure data access, and human oversight where it matters.",
    deliverables: ["AI use-case discovery", "LLM and provider integration", "RAG-ready knowledge pipeline", "Workflow automation", "Evaluation and monitoring setup"],
    team: "AI Engineer • Backend & Product Engineering",
  },
  {
    goal: "Ongoing System Maintenance", tag: "Reliability Partnership", title: "Continuous Care & Optimization",
    duration: "Monthly Engagement",
    description: "A dependable engineering partner for bug fixes, security updates, performance improvements, monitoring, and continuous product enhancements.",
    deliverables: ["Health and security checks", "Priority bug-fix queue", "Performance optimization", "Uptime and error monitoring", "Monthly engineering report"],
    team: "Dedicated Support Engineer • On-call Escalation",
  },
];

export default function FindYourFit() {
  const [active, setActive] = useState(0);
  const current = packages[active];

  return (
    <section className="bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#4200b0]">— Tailored Engagement</p>
          <h2 className="font-heading mb-4 text-3xl font-bold text-[#171542] sm:text-4xl">Find Your Fit</h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-[#494455]">
            Select your primary business objective to reveal the ideal technology stack, team composition, and delivery engagement.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          {packages.map((item, index) => (
            <button key={item.goal} type="button" onClick={() => setActive(index)}
              className={`rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-95 ${active === index ? "bg-gradient-to-r from-[#8b3dff] to-[#ff3d9a] text-white shadow-[0_8px_20px_rgba(139,61,255,0.25)]" : "border border-[#e8e5f5] bg-[#f5f2ff] text-[#171542] hover:border-[#5b21d9] hover:text-[#4200b0]"}`}>
              {active === index && <span className="material-symbols-outlined mr-1 align-middle text-lg">check_circle</span>}
              {item.goal}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#5b21d9]/20 bg-[#f5f2ff] p-6 shadow-[0_20px_40px_-12px_rgba(91,33,217,0.08)] sm:p-8 lg:p-12">
          <div className="mb-8 flex flex-col gap-4 border-b border-[#e8e5f5] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="rounded-full border border-[#710fe5]/20 bg-[#e9e5ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#710fe5]">{current.tag}</span>
              <h3 className="font-heading mt-3 text-xl font-bold text-[#171542] sm:text-2xl">{current.title}</h3>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8e5f5] bg-white px-4 py-2 text-xs font-semibold text-[#4200b0]">
              <span className="material-symbols-outlined text-lg">timelapse</span>{current.duration}
            </div>
          </div>
          <p className="mb-8 text-base leading-7 text-[#494455] sm:text-lg">{current.description}</p>
          <div className="mb-10 grid grid-cols-1 gap-3 md:grid-cols-2">
            {current.deliverables.map((item, index) => (
              <div key={item} className={`flex items-center gap-3 rounded-xl border border-[#e8e5f5] bg-white p-4 ${index === 4 ? "md:col-span-2" : ""}`}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#efebff] text-[#5b21d9]">
                  <span className="material-symbols-outlined text-lg">check</span>
                </span>
                <span className="text-sm font-medium text-[#171542]">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5 border-t border-[#e8e5f5] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#494455]">
              <span className="material-symbols-outlined text-xl text-[#5b21d9]">groups</span>{current.team}
            </div>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b3dff] to-[#ff3d9a] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(139,61,255,0.35)]">
              Schedule Free Architecture Scoping Session <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

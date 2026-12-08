import { useState } from "react";
// import dashboardImage from "../../../assets/hero/hero-dark-image.png";

const solutions = {
  "Business Website": {
    title: "High-Conversion Digital Foundation",
    description: "We don't simply assemble templates. We build high-throughput corporate digital presences optimized for brand reputation and pipeline generation.",
    points: [
      ["High-Converting Custom Architecture", "Structured information paths and intentional visual pathways designed to turn visitors into booked inquiries."],
      ["Lightning-Fast Performance & SEO", "Sub-second Core Web Vitals, zero bloated third-party dependencies, and clean technical indexability."],
      ["Seamless Headless CMS Control", "Empower marketing teams to update content, publish case studies, and launch landing pages in clicks."],
      ["Enterprise Security & Compliance", "Automated SSL, SOC2-ready hosting environments, and strict data governance built into every line."]
    ]
  },
  "E-Commerce": {
    title: "Commerce Built to Convert",
    description: "Create a smooth shopping experience with secure checkout, inventory workflows and a storefront designed to turn visits into sales.",
    points: [
      ["Conversion-First Storefronts", "Clear product journeys and focused calls to action that help customers complete purchases."],
      ["Secure Payments", "Integrate trusted payment providers and reliable checkout experiences."],
      ["Inventory & Order Workflows", "Keep product availability, orders and customer updates organized."],
      ["Performance at Every Step", "Fast product pages and responsive experiences across mobile and desktop."]
    ]
  },
  "Web Apps": {
    title: "Purpose-Built Web Applications",
    description: "Turn complex workflows into reliable digital products with thoughtful interfaces, robust APIs and scalable architecture.",
    points: [
      ["Custom Business Workflows", "Build around the way your team actually works instead of forcing generic templates."],
      ["API-Driven Architecture", "Connect your application to the services and data your business depends on."],
      ["Role-Based Experiences", "Give customers, teams and administrators the right tools and permissions."],
      ["Reliable Engineering", "Prioritize security, testing, maintainability and long-term growth."]
    ]
  },
  "Learn Tech": {
    title: "Learn by Building Real Products",
    description: "Move beyond passive tutorials with structured learning, practical projects and guidance focused on real engineering skills.",
    points: [
      ["Project-Based Learning", "Build portfolio-ready applications while learning the fundamentals."],
      ["Mentorship & Code Reviews", "Get feedback that helps you improve your problem-solving and coding practices."],
      ["Modern Development Stack", "Practice with current frontend, backend, database and deployment tools."],
      ["Career-Focused Guidance", "Learn how to present your work and prepare for technical opportunities."]
    ]
  }
};

export default function SolveForYouTabs() {
  const [active, setActive] = useState("Business Website");
  const current = solutions[active];

  return (
    <section className="relative bg-[#F5F2FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-[#710FE5]">— Tailored Solutions</span>
          <h2 className="mb-7 font-heading text-3xl font-bold tracking-tight text-[#171542] sm:text-4xl">What can we solve for you?</h2>
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-[#E8E5F5] bg-white p-1.5 shadow-sm">
            {Object.keys(solutions).map((tab) => (
              <button key={tab} type="button" onClick={() => setActive(tab)} aria-pressed={active === tab} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${active === tab ? "bg-gradient-to-r from-[#4200B0] to-[#710FE5] text-white shadow-sm" : "text-[#494455] hover:bg-[#E9E5FF] hover:text-[#4200B0]"}`}>{tab}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="mb-5"><h3 className="mb-2 font-heading text-2xl font-semibold text-[#171542]">{current.title}</h3><p className="text-base leading-7 text-[#494455]">{current.description}</p></div>
            {current.points.map(([title, description], index) => (
              <article key={title} className="flex items-start gap-4 rounded-2xl border border-[#E8E5F5] bg-white p-5 shadow-sm transition hover:shadow-md">
                <span className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full ${["bg-[#5B21D9]", "bg-[#8B3DFF]", "bg-[#FF3D9A]", "bg-[#14123F]"][index]}`} />
                <div><h4 className="font-heading text-base font-semibold text-[#171542]">{title}</h4><p className="mt-1 text-sm leading-6 text-[#494455]">{description}</p></div>
              </article>
            ))}
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-[#E8E5F5] bg-white p-4 shadow-[0_12px_32px_rgba(20,18,63,0.06)]">
              {/* <img src={dashboardImage} alt="Digital product dashboard preview" className="h-80 w-full rounded-2xl object-cover" /> */}
              <img alt="Digital product dashboard preview" className="h-80 w-full rounded-2xl object-cover" />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#171542]"><span className="h-3 w-3 rounded-full bg-emerald-500" />Client Solution Snapshot</span>
                <span className="font-mono text-xs text-[#494455]">React • Tailwind • APIs</span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#E8E5F5] bg-white p-5 text-center shadow-lg sm:gap-4 sm:p-6">
              <div className="border-r border-[#CAC3D8]/40 pr-2"><p className="font-heading text-xl font-bold text-[#4200B0] sm:text-2xl">+180%</p><p className="mt-1 text-[11px] font-medium text-[#494455] sm:text-xs">Avg Traffic Growth</p></div>
              <div className="border-r border-[#CAC3D8]/40 pr-2"><p className="font-heading text-xl font-bold text-[#710FE5] sm:text-2xl">99.9%</p><p className="mt-1 text-[11px] font-medium text-[#494455] sm:text-xs">Edge Uptime SLA</p></div>
              <div><p className="font-heading text-xl font-bold text-[#A1005A] sm:text-2xl">2.4x</p><p className="mt-1 text-[11px] font-medium text-[#494455] sm:text-xs">Conversion Uplift</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

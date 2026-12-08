import React from "react";

const tracks = [
  {
    number: "01", icon: "</>", duration: "16 Weeks • Part-Time / Full-Time",
    title: "Full Stack Web (MERN & Next.js)",
    description: "Master modern scalable web development from backend API architecture and database indexing to reactive frontends.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Next.js 15", "TypeScript", "Tailwind CSS"],
    project: "Multi-tenant SaaS billing platform with real-time analytics & Stripe integration.",
    accent: "#5B21D9",
  },
  {
    number: "02", icon: "▣", duration: "Popular • 16 Weeks",
    title: "Frontend Development & Modern UI",
    description: "Specialize in high-fidelity responsive user interfaces, fluid animations, micro-interactions, and headless CMS integrations.",
    tech: ["HTML5/CSS3", "TypeScript", "React 19", "Tailwind CSS", "Vite", "Framer Motion", "GraphQL"],
    project: "Ultra-responsive headless e-commerce store with 99+ Core Web Vitals score.",
    accent: "#710FE5",
    popular: true,
  },
  {
    number: "03", icon: "✳", duration: "16 Weeks • Part-Time / Full-Time",
    title: "UI/UX Design with Figma",
    description: "Craft production-grade design systems, interactive prototypes, user journeys, accessibility audits, and design-to-code handoffs.",
    tech: ["Figma", "Design Tokens", "User Research", "Wireframing", "Auto Layout", "WCAG 2.2", "Prototyping"],
    project: "Complete cross-platform FinTech design system with 200+ documented tokens & components.",
    accent: "#FF3D9A",
  },
];

export default function ProgramTracks() {
  return (
    <section id="programs" className="bg-[#F5F2FF] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl space-y-3 text-center md:mb-16">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— CAREER TRACKS<span className="h-0.5 w-6 bg-[#FF3D9A]" /></p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#171542] sm:text-4xl">Engineered for Industry <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Readiness</span></h2>
          <p className="text-lg leading-8 text-[#494455]">Direct immersion into high-performance product builds. Choose your pathway to enterprise-level competency.</p>
        </div>
        <div className="grid gap-7 lg:grid-cols-3">
          {tracks.map((track) => (
            <article key={track.number} className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E5F5] bg-white p-7 shadow-[0_4px_20px_-2px_rgba(20,18,63,.04)] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <span className="pointer-events-none absolute -right-1 -top-7 font-heading text-8xl font-extrabold text-[#EDE9FE]/80">{track.number}</span>
              <div className="relative space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F2FF] text-2xl font-bold text-[#5B21D9] transition group-hover:scale-105">{track.icon}</span>
                  <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${track.popular ? "bg-[#EBDCFF] text-[#5D00C2]" : "border border-[#E8E5F5] bg-[#F5F2FF] text-[#494455]"}`}>{track.duration}</span>
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-[#171542] transition group-hover:text-[#5B21D9]">{track.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#494455]">{track.description}</p>
                </div>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#7A7487]">Technologies Covered</p>
                  <div className="flex flex-wrap gap-1.5">
                    {track.tech.map((tech) => <span key={tech} className="rounded-md bg-[#F5F2FF] px-2.5 py-1 text-xs font-medium text-[#5B21D9]">{tech}</span>)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E8E5F5] border-l-4 bg-[#F5F2FF] p-3.5" style={{ borderLeftColor: track.accent }}>
                  <p className="text-xs font-semibold text-[#171542]">Sample Project:</p>
                  <p className="mt-1 text-xs leading-5 text-[#494455]">{track.project}</p>
                </div>
              </div>
              <a href="#enquiry" className="mt-7 flex items-center justify-between border-t border-[#CAC3D8]/40 pt-6 text-sm font-semibold text-[#5B21D9] transition hover:text-[#710FE5]">
                <span>View Syllabus & Enroll</span><span className="transition group-hover:translate-x-1">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

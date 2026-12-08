import React from "react";

const steps = [
  ["01", "Discover", "Establish your baseline through technical diagnostics, goal mapping, and personalized learning plans.", "Foundation (Weeks 1-2)"],
  ["02", "Learn", "Build strong fundamentals through focused masterclasses, guided practice, and mentor-led sessions.", "Core Skills (Weeks 3-5)"],
  ["03", "Collaborate", "Work in agile teams, review code, and solve practical engineering challenges together.", "Team Sprints (Weeks 6-11)"],
  ["04", "Build", "Developing enterprise-grade production software for real-world client briefs.", "Phase 4 (Weeks 12-14)"],
  ["05", "Present", "Demo Day presentation to agency partner network, technical recruiters, and hiring managers.", "Demo Day (Weeks 15-16)"],
];

export default function LearningJourney() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl space-y-3 text-center md:mb-16">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— CURRICULUM ARCHITECTURE<span className="h-0.5 w-6 bg-[#FF3D9A]" /></p>
          <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Your 5-Step <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Learning Journey</span></h2>
          <p className="text-lg leading-8 text-[#494455]">A systematic transformation model transitioning you from foundational concepts to agency-grade software delivery.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([number, title, description, phase], index) => (
            <article key={number} className="flex flex-col justify-between rounded-3xl border border-[#E8E5F5] bg-[#F5F2FF] p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-heading text-3xl font-extrabold" style={{ color: index % 2 ? "#8B3DFF" : "#FF3D9A", opacity: .65 }}>{number}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E5F5] bg-white text-lg text-[#5B21D9]">{["⌕", "▤", "⌘", "⚙", "↗"][index]}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#171542]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#494455]">{description}</p>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-[#CAC3D8]/50 pt-4 text-xs font-semibold" style={{ color: index === 4 ? "#FF3D9A" : "#5B21D9" }}>
                <span className="h-2 w-2 rounded-full bg-current" />{phase}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

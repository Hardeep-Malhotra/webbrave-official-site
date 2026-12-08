import React from "react";

const profiles = [
  ["↗", "Career Switchers", "Transitioning into high-growth tech careers with dedicated focus and persistence."],
  ["▤", "CS & IT Graduates", "Seeking battle-tested production experience to bridge academic theory and agency work."],
  ["⌘", "Self-Taught Developers", "Needing senior mentorship, architectural rigor, and peer review to reach senior tier."],
  ["✳", "Product Designers", "Mastering advanced design systems, accessibility tokens, and Figma-to-code mechanics."],
];

export default function WhoCanJoin() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— CANDIDATE PROFILE</p>
          <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Who Thrives in Our <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Cohorts</span></h2>
          <p className="text-lg leading-8 text-[#494455]">Our curriculum is built for driven learners who value craftsmanship, real pressure, and tangible outcomes over passive video watching.</p>
          <div className="space-y-3 rounded-2xl border border-[#E8E5F5] bg-[#F5F2FF] p-6">
            <div className="flex items-center gap-2 font-bold text-[#4200B0]"><span className="text-xl">✓</span> Admissions Requirement</div>
            <p className="text-sm leading-6 text-[#494455]">No prior corporate experience is mandatory, but all applicants undergo a logic diagnostic and personal interview to evaluate motivation and commitment.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {profiles.map(([icon, title, description]) => (
            <article key={title} className="flex items-start gap-4 rounded-2xl border border-[#E8E5F5] bg-white p-6 shadow-sm transition hover:border-[#5B21D9]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F2FF] text-lg font-bold text-[#5B21D9]">{icon}</span>
              <div><h3 className="font-heading text-base font-semibold text-[#171542]">{title}</h3><p className="mt-1 text-sm leading-5 text-[#494455]">{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

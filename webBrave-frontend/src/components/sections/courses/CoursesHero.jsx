import React from "react";

const credentials = [
  ["#FF3D9A", "16-Week Immersive Tracks"],
  ["#8B3DFF", "1-on-1 Senior Mentorship"],
  ["#FF3D9A", "Live Client Projects"],
  ["#10B981", "94% Placement Rate"],
];

export default function CoursesHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_20%,rgba(139,61,255,.09),transparent_55%)] py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]">
            <span className="h-0.5 w-6 bg-[#FF3D9A]" />
            — WEBBRAVE ACADEMY &amp; TECH MENTORSHIP
          </div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-[#171542] sm:text-5xl lg:text-6xl">
            Learn. Build. <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Lead.</span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[#494455]">
            High-intensity, project-driven apprenticeship training preparing ambitious builders for modern software engineering and product design careers.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {credentials.map(([color, label]) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-[#E8E5F5] bg-[#F5F2FF] px-3.5 py-2 text-xs font-semibold text-[#4200B0]">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                {label}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-4 pt-3 sm:flex-row">
            <a href="#enquiry" className="rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-8 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5">Enquire Now</a>
            <a href="#programs" className="rounded-full border border-[#E8E5F5] bg-white px-7 py-3.5 text-center text-sm font-semibold text-[#171542] transition hover:border-[#5B21D9] hover:bg-[#F5F2FF]">Explore Curriculum ↓</a>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="rounded-[2rem] border border-[#E8E5F5] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(20,18,63,.12)]">
            {/* Intentionally black image placeholder: replace with a real academy image later. */}
            <div role="img" aria-label="Academy image placeholder" className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-black sm:aspect-[5/4]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14123F] via-black to-[#5B21D9]/50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/70">
                <span className="font-heading text-5xl font-extrabold tracking-tight">W<span className="text-[#FF3D9A]">B</span></span>
                <span className="text-xs font-semibold uppercase tracking-[.25em]">Academy Visual</span>
              </div>
            </div>
            <div className="relative mx-4 -mt-5 flex items-center gap-3 rounded-2xl border border-[#E8E5F5] bg-white/95 p-4 shadow-lg backdrop-blur">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F2FF] text-xl text-[#5B21D9]">◷</span>
              <div>
                <p className="font-heading text-sm font-semibold text-[#171542]">Next Cohort Starts Soon</p>
                <p className="text-xs text-[#494455]">12 Seats Remaining in Academy Spring Track</p>
              </div>
              <span className="ml-auto h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#FF3D9A]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

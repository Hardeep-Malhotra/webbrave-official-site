import { useState } from "react";
// import academyImage from "../../../assets/hero/hero-dark-image.png";

const tracks = [
  { title: "Full-Stack Modern Web Engineering", duration: "16 Weeks", stack: "React, Node, SQL", extra: "TypeScript & Cloud", outcome: "Career-focused", result: "Portfolio projects" },
  { title: "Frontend Engineering", duration: "12 Weeks", stack: "React, TypeScript", extra: "Tailwind & Testing", outcome: "UI Engineering", result: "Production-ready UI" },
  { title: "Backend Engineering", duration: "16 Weeks", stack: "Node, Express, MongoDB", extra: "APIs & Deployment", outcome: "Backend Development", result: "Scalable APIs" },
];

export default function AcademyHighlight() {
  const [index, setIndex] = useState(0);
  const track = tracks[index];
  const change = (direction) => setIndex((current) => (current + direction + tracks.length) % tracks.length);

  return (
    <section id="courses" className="relative overflow-hidden bg-gradient-to-r from-[#5B21D9] via-[#710FE5] to-[#FF3D9A] py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md"><span className="h-2 w-2 rounded-full bg-amber-300" />Academy Cohort</span>
          <h2 className="mb-6 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">Learn. Build. Lead.<br />Engineered For The Real World.</h2>
          <p className="mb-8 text-lg leading-8 text-white/90">Forget passive tutorials. Join our rigorous software engineering apprentice tracks where you work on practical projects and develop skills for the real world.</p>
          <div className="mb-8 space-y-4 text-sm font-medium">
            {["1-on-1 Mentorship from practicing Tech Leads", "Portfolio built with practical, real-world projects", "Career guidance and interview preparation"].map((item) => <div key={item} className="flex items-center gap-3"><span className="text-xl text-amber-300">✓</span>{item}</div>)}
          </div>
          <a href="/courses" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#14123F] shadow-lg transition hover:scale-105 hover:bg-[#F5F2FF]">Explore Academy Programs <span>→</span></a>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-[28px] border border-[#E8E5F5] bg-white p-6 text-[#171542] shadow-[0_24px_48px_rgba(20,18,63,0.18)] sm:p-10">
            <div className="flex items-center justify-between gap-4 border-b border-[#CAC3D8]/40 pb-6">
              <div><span className="mb-1 block text-xs font-bold uppercase tracking-widest text-[#710FE5]">Featured Immersive Track</span><h3 className="font-heading text-xl font-bold sm:text-2xl">{track.title}</h3></div>
              <div className="flex shrink-0 gap-2"><button type="button" aria-label="Previous academy track" onClick={() => change(-1)} className="h-10 w-10 rounded-full border border-[#CAC3D8] transition hover:bg-[#F5F2FF]">‹</button><button type="button" aria-label="Next academy track" onClick={() => change(1)} className="h-10 w-10 rounded-full border border-[#CAC3D8] transition hover:bg-[#F5F2FF]">›</button></div>
            </div>
            <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3">
              <div className="rounded-xl bg-[#F5F2FF] p-4"><p className="text-xs text-[#494455]">Duration</p><p className="mt-1 font-heading font-bold">{track.duration}</p><p className="mt-1 text-xs font-semibold text-[#4200B0]">Part-time / Full-time</p></div>
              <div className="rounded-xl bg-[#F5F2FF] p-4"><p className="text-xs text-[#494455]">Core Stack</p><p className="mt-1 font-heading text-sm font-bold">{track.stack}</p><p className="mt-1 text-xs font-semibold text-[#4200B0]">{track.extra}</p></div>
              <div className="rounded-xl bg-[#F5F2FF] p-4"><p className="text-xs text-[#494455]">Outcome</p><p className="mt-1 font-heading text-sm font-bold">{track.outcome}</p><p className="mt-1 text-xs font-semibold text-emerald-600">{track.result}</p></div>
            </div>
            <div className="relative mb-6 h-44 overflow-hidden rounded-2xl border border-[#E8E5F5]">
              {/* <img src={academyImage} alt="Students learning and building software projects" className="h-full w-full object-cover" /> */}
              <img  alt="Students learning and building software projects" className="h-full w-full object-cover" />
              <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-3 py-1 text-xs font-semibold text-[#171542] backdrop-blur">Student Capstone: Multi-Vendor Marketplace</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-1.5">{tracks.map((item, i) => <span key={item.title} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-[#710FE5]" : "w-2 bg-[#CAC3D8]"}`} />)}</div>
              <a href="/courses" className="inline-flex items-center text-sm font-bold text-[#710FE5] hover:underline">View Full Syllabus <span className="ml-1">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

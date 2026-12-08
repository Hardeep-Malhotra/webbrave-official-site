import React from "react";

const benefits = [
  ["⌘", "Dual-Engine Model", "Learn directly alongside our active client engineering agency—no outdated canned tutorials or toy applications."],
  ["◎", "1-on-1 Lead Mentorship", "Weekly dedicated code reviews and career architecture sessions from practicing staff engineers and agency leads."],
  ["⌁", "Production-Grade Repos", "Graduate with clean GitHub commits, automated test suites, CI/CD pipelines, and deployed live URLs, not cookie-cutter to-dos."],
  ["↗", "Direct Placement Runway", "Direct pipeline to internal WebBrave agency apprenticeship spots and hiring partner referral network across North America & Europe."],
];

export default function WhyWebBrave() {
  return (
    <section className="bg-[#F5F2FF] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl space-y-3 text-center md:mb-16">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— THE WEBBRAVE ADVANTAGE<span className="h-0.5 w-6 bg-[#FF3D9A]" /></p>
          <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Why Learn at <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">WebBrave</span> Academy</h2>
          <p className="text-lg leading-8 text-[#494455]">We are not a generic tutorial mill. We operate an active digital solutions studio where fellows write code destined for the market.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(([icon, title, description]) => (
            <article key={title} className="space-y-4 rounded-3xl border border-[#E8E5F5] bg-white p-7 shadow-[0_4px_20px_-2px_rgba(20,18,63,.04)] transition hover:-translate-y-1 hover:shadow-xl">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F2FF] text-2xl font-bold text-[#5B21D9]">{icon}</span>
              <h3 className="font-heading text-lg font-semibold text-[#171542]">{title}</h3>
              <p className="text-sm leading-6 text-[#494455]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

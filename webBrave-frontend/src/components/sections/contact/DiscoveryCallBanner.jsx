import React from "react";

export default function DiscoveryCallBanner() {
  return <section className="bg-white px-6 pb-20 sm:px-8 md:pb-24 lg:px-12">
    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#14123F] px-7 py-12 text-center sm:px-12 md:py-16">
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-[#8B3DFF]/30 blur-3xl"/>
      <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#FF3D9A]/20 blur-3xl"/>
      <div className="relative mx-auto max-w-3xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-[#D7BFFF]">— PREFER A QUICK CHAT?</p>
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Let's Talk Through Your <span className="bg-gradient-to-r from-[#C9A7FF] to-[#FF8BC2] bg-clip-text text-transparent">Ideas.</span></h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">Book a discovery conversation to discuss your goals, explore possibilities, and find the right way forward.</p>
        <a href="mailto:hello@webbrave.studio?subject=Discovery%20Call" className="mt-8 inline-flex rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#4200B0] transition hover:-translate-y-0.5 hover:bg-[#F5F2FF]">Schedule a Discovery Call ↗</a>
      </div>
    </div>
  </section>;
}

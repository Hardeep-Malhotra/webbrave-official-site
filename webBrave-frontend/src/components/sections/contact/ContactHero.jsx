import React from "react";

export default function ContactHero() {
  return <section className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_15%,rgba(139,61,255,.12),transparent_45%)] py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.18em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]"/>— LET'S BUILD SOMETHING GREAT</p>
        <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-[#171542] sm:text-5xl lg:text-6xl">Let's Start a <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Conversation.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#494455]">Have a project in mind, need technical guidance, or want to learn more about our academy? Our team is ready to hear from you.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#inquiry" className="rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5">Send an Inquiry →</a>
          <a href="#contact-details" className="rounded-full border border-[#E8E5F5] bg-white px-8 py-3.5 text-sm font-semibold text-[#171542] hover:border-[#5B21D9]">Contact Details</a>
        </div>
      </div>
    </div>
  </section>;
}

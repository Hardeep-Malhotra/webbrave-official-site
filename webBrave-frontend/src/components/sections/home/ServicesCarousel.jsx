import { useRef } from "react";

const services = [
  { icon: "</>", tag: "ENGINEERING", title: "Custom Web Development", description: "Engineered for velocity, scalability, and airtight resilience with modern framework standards.", chips: ["Next.js / React", "Tailwind CSS", "High SEO Score", "API Integration"], color: "purple" },
  { icon: "▣", tag: "COMMERCE", title: "E-Commerce Systems", description: "Conversion-obsessed storefront architectures engineered for high-volume transactions and retention.", chips: ["Shopify & Headless", "Stripe & Payments", "Inventory Sync", "Optimized Checkout"], color: "violet" },
  { icon: "✳", tag: "CREATIVE", title: "UI/UX & Product Design", description: "Design systems, rapid prototyping, and aesthetic rigor that elevate your brand's market standing.", chips: ["Figma Prototypes", "Design Systems", "User Research", "Micro-Interactions"], color: "pink" },
  { icon: "▤", tag: "ACADEMY", title: "Tech Career Training", description: "Apprenticeship-driven curriculum focused on building real enterprise software and landing roles.", chips: ["Full-Stack Web", "Hands-on Projects", "Mentorship", "Career Guidance"], color: "purple" },
];

const tones = {
  purple: "text-[#4200B0] bg-[#E8DEFF]/60 group-hover:bg-[#4200B0]",
  violet: "text-[#710FE5] bg-[#EBDCFF]/70 group-hover:bg-[#710FE5]",
  pink: "text-[#FF3D9A] bg-[#FFD9E3]/70 group-hover:bg-[#FF3D9A]",
};

export default function ServicesCarousel() {
  const trackRef = useRef(null);
  const move = (direction) => trackRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });

  return (
    <section id="services" className="relative bg-[#FCF8FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 flex items-end justify-between gap-5">
          <div><span className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-[#710FE5]">— Core Capabilities</span><h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Our Services</h2></div>
          <div className="flex gap-3">
            <button type="button" aria-label="Previous services" onClick={() => move(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CAC3D8]/60 bg-white text-xl text-[#171542] shadow-sm transition hover:border-[#710FE5] hover:bg-[#F5F2FF]">‹</button>
            <button type="button" aria-label="Next services" onClick={() => move(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CAC3D8]/60 bg-white text-xl text-[#171542] shadow-sm transition hover:border-[#710FE5] hover:bg-[#F5F2FF]">›</button>
          </div>
        </div>
        <div ref={trackRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article key={service.title} className="group flex flex-col justify-between rounded-[24px] border border-[#E8E5F5] bg-white p-7 shadow-[0_4px_20px_-2px_rgba(20,18,63,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#5B21D9] hover:shadow-[0_20px_40px_-12px_rgba(20,18,63,0.08)]">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-colors group-hover:text-white ${tones[service.color]}`}>{service.icon}</div>
                  <span className="rounded-full bg-[#F5F2FF] px-3 py-1 text-[10px] font-bold tracking-wider text-[#4200B0]">{service.tag}</span>
                </div>
                <h3 className="mb-3 font-heading text-lg font-bold text-[#171542]">{service.title}</h3>
                <p className="mb-6 text-sm leading-6 text-[#494455]">{service.description}</p>
                <div className="mb-8 flex flex-wrap gap-2">{service.chips.map((chip) => <span key={chip} className="rounded-full border border-[#E8E5F5] bg-[#F5F2FF] px-2.5 py-1 text-[11px] font-semibold text-[#494455]">{chip}</span>)}</div>
              </div>
              <a href="/services" className="flex items-center justify-between border-t border-[#CAC3D8]/30 pt-4 text-sm font-semibold text-[#4200B0] transition group-hover:text-[#710FE5]">Learn More <span className="transition group-hover:translate-x-1">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

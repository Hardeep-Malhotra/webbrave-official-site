import { useState } from "react";

const faqs = [
  { q: "How long does a typical web project take?", a: "Most custom business websites ship within 3 to 6 weeks from initial kickoff. Complex web applications, customer portals, or e-commerce platforms with bespoke ERP integrations typically range between 8 to 14 weeks based on sprint scopes." },
  { q: "Do you offer post-launch maintenance & updates?", a: "Yes. Every project includes 30 days of comprehensive hyper-care warranty. Following launch, we provide maintenance retainers covering security updates, continuous SEO tuning, analytics reporting, and ongoing feature rollouts." },
  { q: "What makes your tech training academy unique?", a: "Our academy focuses on practical learning. Students work on real-world style projects with code reviews and guidance from experienced developers, helping them become workforce-ready." },
  { q: "How does pricing and quote estimation work?", a: "We provide transparent, fixed-scope proposals. Following a complimentary discovery consultation, you receive an itemized technical roadmap and milestone delivery estimates." },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section className="relative bg-[#F5F2FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-[#710FE5]">— Frequently Asked Questions</span>
          <h2 className="mb-4 font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Got Questions? We Have Answers.</h2>
          <p className="text-base leading-7 text-[#494455]">Everything you need to know about our web development partnerships and training admissions.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <article key={faq.q} className="rounded-[24px] border border-[#E8E5F5] bg-white p-7 shadow-sm transition hover:shadow-md">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-start justify-between gap-4 text-left">
                  <span><span className="mb-3 inline-flex rounded-full bg-[#E8DEFF]/60 px-3 py-1 text-xs font-bold text-[#4200B0]">0{index + 1}</span><span className="block font-heading text-base font-bold text-[#171542]">{faq.q}</span></span>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F2FF] text-xl text-[#710FE5]">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="mt-4 border-t border-[#CAC3D8]/30 pt-4 text-sm leading-6 text-[#494455]">{faq.a}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

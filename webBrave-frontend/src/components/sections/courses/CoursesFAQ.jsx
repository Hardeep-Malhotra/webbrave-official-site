import React from "react";

const faqs = [
  ["What is the weekly time commitment required?", "Full-time cohorts require approximately 35 hours per week including core masterclasses, pair programming sprints, and client development. Part-time tracks are designed for working professionals and require 15 hours per week with sessions conducted on weekday evenings and Saturday mornings."],
  ["Do I need prior programming experience before joining?", "While basic computer literacy and baseline logic aptitude are necessary, prior professional coding experience is not strictly required. Upon admission acceptance, each fellow receives a curated 3-week asynchronous Pre-Flight module covering foundational JavaScript, HTML/CSS semantics, or Figma basics."],
  ["How does the agency apprenticeship and placement guarantee work?", "Top-performing fellows in Phase 4 are directly integrated into paid WebBrave Solutions client production sprints under senior supervision. All graduates receive targeted portfolio reviews, mock algorithmic & architectural interviews, and direct introductions across our enterprise partner network."],
  ["Are flexible installment plans or scholarships available?", "Yes. We offer zero-interest monthly installment schedules divided across the 16-week period. Furthermore, we sponsor merit-based diversity grants and partial scholarships for exceptional applicants from non-traditional or underrepresented technical backgrounds."],
];

export default function CoursesFAQ() {
  return (
    <section className="bg-[#F5F2FF] py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="mb-12 space-y-3 text-center md:mb-16">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— FREQUENTLY ASKED QUESTIONS<span className="h-0.5 w-6 bg-[#FF3D9A]" /></p>
          <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Got Questions About <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Academy</span>?</h2>
          <p className="text-lg leading-8 text-[#494455]">Everything you need to know about time commitments, expectations, and mentorship structure.</p>
        </div>
        <div className="space-y-4">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-2xl border border-[#E8E5F5] bg-white p-6 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-[#171542]">
                {question}<span className="text-xl text-[#5B21D9] transition group-open:rotate-180">⌄</span>
              </summary>
              <p className="mt-4 border-t border-[#CAC3D8]/40 pt-4 text-sm leading-7 text-[#494455]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

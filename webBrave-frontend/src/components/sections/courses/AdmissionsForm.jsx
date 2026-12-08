import React, { useState } from "react";

export default function AdmissionsForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="enquiry" className="bg-[radial-gradient(circle_at_80%_20%,rgba(139,61,255,.08),transparent_55%)] bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E8E5F5] bg-[#F5F2FF] p-7 shadow-xl sm:p-12">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[.15em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]" />— ADMISSIONS APPLICATION<span className="h-0.5 w-6 bg-[#FF3D9A]" /></p>
            <h2 className="font-heading text-3xl font-bold text-[#171542] sm:text-4xl">Take the First Step Toward <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Technical Mastery</span></h2>
            <p className="text-base leading-7 text-[#494455]">Submit your information below. An admissions technical advisor will reach out within 24 hours to schedule your baseline diagnostic conversation.</p>
          </div>
          {submitted ? (
            <div role="status" className="rounded-2xl border border-emerald-200 bg-white p-6 text-center text-sm font-semibold text-emerald-700">Application submitted successfully! Our admissions team will reach out within 24 hours.</div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Full Name *"><input required type="text" placeholder="e.g. Alex Morgan" className={inputClass} /></Field>
                <Field label="Email Address *"><input required type="email" placeholder="alex@domain.com" className={inputClass} /></Field>
                <Field label="Phone Number (+ Country Code) *"><input required type="tel" placeholder="+1 (555) 000-0000" className={inputClass} /></Field>
                <Field label="Program Track *">
                  <select className={inputClass} defaultValue="fullstack">
                    <option value="fullstack">Full Stack Web (MERN & Next.js)</option>
                    <option value="frontend">Frontend Development & Modern UI</option>
                    <option value="uiux">UI/UX Design with Figma</option>
                  </select>
                </Field>
              </div>
              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-[#171542]">Preferred Learning Mode</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E8E5F5] bg-white p-4 hover:border-[#710FE5]"><input defaultChecked name="mode" type="radio" value="fulltime" className="accent-[#710FE5]" /><span><span className="block text-sm font-semibold text-[#171542]">Full-Time Immersive</span><span className="text-xs text-[#494455]">35 hrs/wk • Accelerated track</span></span></label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#E8E5F5] bg-white p-4 hover:border-[#710FE5]"><input name="mode" type="radio" value="parttime" className="accent-[#710FE5]" /><span><span className="block text-sm font-semibold text-[#171542]">Part-Time Flexible</span><span className="text-xs text-[#494455]">15 hrs/wk • Evenings & Weekends</span></span></label>
                </div>
              </fieldset>
              <Field label="Your Background & Goals (Optional)"><textarea rows="4" placeholder="Tell us briefly about your current coding experience and what you want to build during the cohort..." className={`${inputClass} min-h-28 resize-y rounded-2xl py-4`} /></Field>
              <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <button type="submit" className="w-full rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-10 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5 sm:w-auto">Submit Academy Application</button>
                <p className="flex items-center gap-2 text-xs text-[#494455]"><span className="text-emerald-600">🔒</span>100% Secure • Strictly confidential admissions process</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass = "h-[52px] w-full rounded-full border border-[#E8E5F5] bg-white px-6 text-sm text-[#171542] outline-none transition placeholder:text-[#7A7487] focus:border-[#710FE5] focus:ring-4 focus:ring-[#710FE5]/10";

function Field({ label, children }) {
  return <label className="block space-y-2 text-sm font-semibold text-[#171542]">{label}{children}</label>;
}

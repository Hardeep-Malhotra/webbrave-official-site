import React, {useState} from "react";

const field = "mt-2 w-full rounded-xl border border-[#E8E5F5] bg-white px-4 py-3 text-sm text-[#171542] outline-none transition placeholder:text-[#9A94A7] focus:border-[#710FE5] focus:ring-4 focus:ring-[#710FE5]/10";
export default function InquiryForm() {
  const [sent,setSent] = useState(false);
  function submit(e){e.preventDefault();setSent(true);}
  return <section id="inquiry" className="bg-[#FCF8FF] py-20 md:py-24">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:px-12">
      <div className="space-y-6 lg:col-span-5">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-[#710FE5]"><span className="h-0.5 w-6 bg-[#FF3D9A]"/>— GET IN TOUCH</p>
        <h2 className="font-heading text-3xl font-bold leading-tight text-[#171542] sm:text-4xl">Tell Us About Your <span className="bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] bg-clip-text text-transparent">Next Big Idea.</span></h2>
        <p className="text-base leading-8 text-[#494455]">Share a few details and we'll connect you with the right team. Whether it's a digital product, a business website, or an academy question, we're happy to help.</p>
        <div className="rounded-2xl border border-[#E8E5F5] bg-white p-6">
          <p className="font-heading font-semibold text-[#171542]">What happens next?</p>
          <ol className="mt-4 space-y-4 text-sm text-[#494455]">
            {["We review your inquiry and requirements.","The right specialist gets in touch.","We arrange a discovery call and discuss next steps."].map((x,i)=><li key={x} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F2FF] text-xs font-bold text-[#5B21D9]">0{i+1}</span><span className="pt-1 leading-5">{x}</span></li>)}
          </ol>
        </div>
      </div>
      <div className="rounded-[2rem] border border-[#E8E5F5] bg-white p-6 shadow-[0_20px_55px_-25px_rgba(20,18,63,.22)] sm:p-9 lg:col-span-7">
        <div className="mb-7"><h3 className="font-heading text-2xl font-bold text-[#171542]">Send an Inquiry</h3><p className="mt-2 text-sm text-[#706A7C]">Fields marked * are required.</p></div>
        {sent ? <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center text-sm font-semibold text-emerald-800">Thanks for reaching out! Your form is complete. Connect this form to your backend to receive inquiries.</div> :
        <form onSubmit={submit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#171542]">Full Name *<input required name="name" placeholder="Your name" className={field}/></label>
            <label className="text-sm font-semibold text-[#171542]">Work Email *<input required type="email" name="email" placeholder="you@company.com" className={field}/></label>
            <label className="text-sm font-semibold text-[#171542]">Phone Number<input type="tel" name="phone" placeholder="+1 (555) 000-0000" className={field}/></label>
            <label className="text-sm font-semibold text-[#171542]">I'm interested in *
              <select required defaultValue="" name="interest" className={field}><option value="" disabled>Select an option</option><option>Web Development</option><option>E-Commerce Solutions</option><option>UI/UX & Product Design</option><option>Tech Academy / Courses</option><option>Other</option></select>
            </label>
          </div>
          <label className="block text-sm font-semibold text-[#171542]">Project Budget
            <select name="budget" defaultValue="" className={field}><option value="">Select a range (optional)</option><option>Under $2,500</option><option>$2,500 – $5,000</option><option>$5,000 – $10,000</option><option>$10,000+</option><option>Not sure yet</option></select>
          </label>
          <label className="block text-sm font-semibold text-[#171542]">Tell us about your project *<textarea required name="message" rows="5" placeholder="A little context about your goals, timeline, or questions..." className={`${field} resize-y`}/></label>
          <label className="flex items-start gap-3 text-xs leading-5 text-[#706A7C]"><input required type="checkbox" className="mt-1 accent-[#710FE5]"/>I agree to be contacted by WebBrave Solutions regarding this inquiry.</label>
          <button type="submit" className="w-full rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-300/40 transition hover:-translate-y-0.5 sm:w-auto">Send Your Inquiry →</button>
        </form>}
      </div>
    </div>
  </section>;
}

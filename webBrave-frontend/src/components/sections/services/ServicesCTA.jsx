export default function ServicesCTA() {
  return (
    <section id="contact" className="bg-white px-6 py-20 sm:px-10 lg:px-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#14123f] via-[#5b21d9] to-[#ff3d9a] p-8 text-center text-white shadow-2xl sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#ff3d9a]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#8b3dff]/30 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#ffb0cb]">
            Start Your Transformation
          </span>
          <h2 className="font-heading mb-6 text-3xl font-bold text-white sm:text-4xl">Ready to Build Something Extraordinary?</h2>
          <p className="mb-10 text-base leading-7 text-[#f2efff] opacity-90 sm:text-lg">
            Let’s discuss your upcoming release, architectural overhaul, or custom digital product. Get a comprehensive architectural breakdown and transparent cost proposal within 24 hours.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="mailto:solutions@webbrave.com?subject=Schedule%20Consultation" className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#171542] shadow-lg transition hover:scale-[1.02] hover:bg-[#f5f2ff] sm:w-auto">
              Schedule Consultation <span className="material-symbols-outlined text-lg">calendar_month</span>
            </a>
            <a href="mailto:solutions@webbrave.com?subject=Free%20Quote" className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-white/10 sm:w-auto">
              Get Free Quote <span className="material-symbols-outlined text-lg">request_quote</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

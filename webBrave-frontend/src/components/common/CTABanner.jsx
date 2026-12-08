export default function CTABanner() {
  return (
    <section id="contact" className="relative bg-[#FCF8FF] py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-tr from-[#14123F] via-[#5B21D9] to-[#FF3D9A] px-6 py-14 text-center text-white shadow-2xl sm:px-12 md:py-16">
          <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="mb-4 inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">Start Your Transformation</span>
            <h2 className="mb-4 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">Ready to Build Something Extraordinary?</h2>
            <p className="mb-8 text-lg leading-8 text-white/90">Whether you need a flagship website or an intensive tech engineering pathway, WebBrave gives you the competitive edge.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="tel:+15558327283" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#14123F] shadow-lg transition hover:scale-105 hover:bg-[#F5F2FF]">Schedule Consultation <span>▦</span></a>
              <a href="/courses" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10">Explore Academy <span>↓</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

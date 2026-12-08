function CultureBanner() {
  return (
    <section className="px-5 py-10 sm:px-8 lg:py-16">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#17123f] px-7 py-12 text-white shadow-2xl shadow-[#4200b0]/15 sm:px-12 lg:px-16 lg:py-16">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#8b3dff]/40 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#ff3d9a]/25 blur-[90px]" />

        <div className="relative grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#ff9acb]">
              The WebBrave culture
            </span>
            <h2 className="font-heading mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
              Learn. <span className="text-[#c49aff]">Build.</span> <span className="text-[#ff78bd]">Lead.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/70 sm:text-base">
              We believe the best way to understand technology is to work with
              it. Our culture celebrates curiosity, practical experimentation,
              thoughtful collaboration, and the confidence to take ownership.
            </p>
            <a href="/courses" className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#4200b0] transition hover:-translate-y-1 hover:bg-[#fff0f7]">
              Explore learning programs <span className="ml-2">→</span>
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["01", "Learn with intent", "Stay curious and build strong foundations."],
              ["02", "Build with purpose", "Turn knowledge into practical outcomes."],
              ["03", "Lead with confidence", "Take ownership and help others grow."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[.07] p-5 backdrop-blur">
                <span className="font-heading text-sm font-extrabold text-[#ff78bd]">{number}</span>
                <div>
                  <h3 className="font-heading font-bold">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/60">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CultureBanner;

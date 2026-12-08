// import heroImage from "../../../assets/hero/hero-image.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FCF8FF] pb-20 pt-12 lg:pb-28 lg:pt-16">
      <div className="pointer-events-none absolute left-1/4 top-10 -z-0 h-96 w-96 rounded-full bg-[#5B21D9]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-40 -z-0 h-[450px] w-[450px] rounded-full bg-[#8B3DFF]/10 blur-3xl" />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#5B21D9]/20 bg-[#F5F2FF] px-3.5 py-1.5 shadow-sm">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#FF3D9A]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#4200B0]">— Learn • Build • Lead</span>
          </div>
          <h1 className="mb-6 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-[#171542] sm:text-5xl lg:text-[56px] lg:leading-[1.14]">
            Websites That <br />
            <span className="bg-gradient-to-r from-[#4200B0] via-[#8B3DFF] to-[#770041] bg-clip-text text-transparent">Build Businesses</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-8 text-[#494455]">
            Fast, modern, mobile-friendly websites and web apps that help businesses get found and trusted. We combine enterprise engineering with academy-grade talent cultivation.
          </p>
          <div className="mb-10 flex w-full flex-wrap items-center gap-4 sm:w-auto">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#14123F] via-[#5B21D9] to-[#FF3D9A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(20,18,63,0.25)] transition hover:scale-[1.02] hover:shadow-[0_10px_28px_rgba(139,61,255,0.35)] active:scale-95">Get Free Quote <span>→</span></a>
            <a href="#courses" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CAC3D8]/70 bg-white px-7 py-3.5 text-sm font-semibold text-[#171542] shadow-sm transition hover:border-[#4200B0] hover:bg-[#F5F2FF] hover:text-[#4200B0] active:scale-95">Explore Courses <span>♧</span></a>
          </div>
          <div className="flex w-full max-w-lg items-center gap-4 border-t border-[#CAC3D8]/40 pt-6">
            <div className="flex -space-x-2.5">
              {["EL", "MR", "KP", "TC"].map((initials, i) => <span key={initials} className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-[#5B21D9]", "bg-[#14123F]", "bg-[#8B3DFF]", "bg-[#770041]"][i]}`}>{initials}</span>)}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500"><span>★★★★★</span><strong className="ml-2 text-sm text-[#171542]">4.9/5</strong></div>
              <p className="text-xs leading-5 text-[#494455]">Validated satisfaction from 120+ client deployments</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#E8E5F5] bg-white shadow-[0_20px_40px_-12px_rgba(20,18,63,0.12)]">
            {/* <img src={heroImage} alt="WebBrave team collaborating on digital products" className="h-[360px] w-full object-cover sm:h-[460px]" /> */}
            <img alt="WebBrave team collaborating on digital products" className="h-[360px] w-full object-cover sm:h-[460px]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FCF8FF]/35 via-transparent to-transparent lg:opacity-70" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E8E5F5] bg-white/95 p-4 shadow-lg backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F2FF] text-xl text-[#710FE5]">↗</div>
                <div><p className="font-heading text-sm font-bold text-[#171542]">Ready to Ship</p><p className="text-xs text-[#494455]">From concept to production in 21 days</p></div>
              </div>
              <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Live Status</span>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-gradient-to-tr from-[#8B3DFF] to-[#A1005A] opacity-20 blur-xl" />
        </div>
      </div>
    </section>
  );
}

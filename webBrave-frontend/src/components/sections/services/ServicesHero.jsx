const metrics = [
  { icon: "code_blocks", value: "100%", label: "Tailored Code" },
  { icon: "bolt", value: "< 0.8s", label: "Sub-second Speeds" },
  { icon: "verified_user", value: "SOC2 / WCAG", label: "Enterprise Security" },
  { icon: "cloud_done", value: "99.9%", label: "Uptime Guarantee" },
];

export default function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-20 pt-16 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-10 top-0 -z-10 h-96 w-96 rounded-full bg-[#5b21d9]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-1/3 -z-10 h-80 w-80 rounded-full bg-[#ff3d9a]/10 blur-3xl" />
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e8e5f5] bg-[#efebff] px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff3d9a]" />
          <span className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-[#4200b0]">
            — Services &amp; Capabilities
          </span>
        </div>
        <h1 className="font-heading mb-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-[-0.035em] text-[#171542] sm:text-5xl lg:text-[56px] lg:leading-[1.15]">
          Everything you need to{" "}
          <span className="bg-gradient-to-r from-[#5b21d9] to-[#ff3d9a] bg-clip-text text-transparent">
            grow online
          </span>
        </h1>
        <p className="mb-12 max-w-3xl text-base leading-7 text-[#494455] sm:text-lg sm:leading-8">
          Full-lifecycle digital product development from custom websites to high-concurrency web apps and intelligent AI integrations. Engineered for speed, security, and exponential scalability.
        </p>

        <div className="grid w-full max-w-4xl grid-cols-2 gap-3 rounded-2xl border border-[#e8e5f5] bg-white p-3 shadow-[0_4px_20px_-2px_rgba(20,18,63,0.04)] sm:gap-4 sm:p-4 md:grid-cols-4">
          {metrics.map((item, index) => (
            <div key={item.label} className={`flex items-center gap-3 px-2 py-3 text-left sm:px-4 ${index !== 1 ? "md:border-r md:border-[#cac3d8]/40" : ""}`}>
              <span className="material-symbols-outlined text-2xl text-[#5b21d9]">{item.icon}</span>
              <div>
                <div className="font-heading text-base font-bold text-[#171542] sm:text-lg">{item.value}</div>
                <div className="text-xs leading-5 text-[#494455] sm:text-sm">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

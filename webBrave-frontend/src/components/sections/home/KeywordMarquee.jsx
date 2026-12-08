const words = ["WEBSITES", "E-COMMERCE", "WEB APPS", "UI/UX DESIGN", "AI FEATURES", "MAINTENANCE", "TECH TRAINING"];

export default function KeywordMarquee() {
  return (
    <section aria-label="WebBrave capabilities" className="overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#14123F] via-[#5B21D9] to-[#14123F] py-4 shadow-inner">
      <div className="webbrave-marquee-track flex w-max whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] text-white">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {words.map((word, index) => (
              <span key={word} className="mx-6 inline-flex items-center gap-4">{word}<span className={`h-2 w-2 rounded-full ${index % 2 ? "bg-[#8B3DFF] shadow-[0_0_8px_#8B3DFF]" : "bg-[#FF3D9A] shadow-[0_0_8px_#FF3D9A]"}`} /></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

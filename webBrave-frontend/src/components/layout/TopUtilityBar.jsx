const phone = "8950516966";
const email = "webbravesolutions.in@gmail.com";

export default function TopUtilityBar() {
  return (
    <header className="relative z-50 w-full border-b border-white/10 bg-[#14123F] px-4 py-2 text-[13px] text-white sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a className="opacity-90 transition hover:opacity-100" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>☎ <span className="ml-1">{phone}</span></a>
          <a className="hidden opacity-90 transition hover:opacity-100 sm:inline" href={`mailto:${email}`}>✉ <span className="ml-1">{email}</span></a>
          <span className="hidden opacity-75 lg:inline">◷ <span className="ml-1">Mon - Fri: 8:00 AM – 6:00 PM EST</span></span>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden items-center gap-2 rounded-full bg-[#5B21D9]/40 px-2.5 py-1 text-[11px] text-[#E8DEFF] sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3D9A]" />
            Open for Q2 Consultations
          </span>
          <a className="font-semibold text-[#FFD9E3] underline underline-offset-4 transition hover:text-white" href="#contact">Get Free Quote</a>
        </div>
      </div>
    </header>
  );
}

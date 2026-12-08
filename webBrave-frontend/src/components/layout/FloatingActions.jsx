export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3 sm:right-6">
      <a aria-label="Direct chat via WhatsApp" href="https://wa.me/15558327283" target="_blank" rel="noopener noreferrer" className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg transition hover:scale-110 hover:shadow-2xl active:scale-95">✆<span className="absolute -right-1 -top-1 h-3.5 w-3.5 animate-ping rounded-full border-2 border-white bg-[#FF3D9A]" /><span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FF3D9A]" /></a>
      <button type="button" aria-label="Scroll back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E5F5] bg-white text-2xl text-[#171542] shadow-md transition hover:-translate-y-1 hover:shadow-lg active:scale-95">⌃</button>
    </div>
  );
}

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Courses", to: "/courses" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${
      isActive ? "text-[#710FE5]" : "text-[#494455] hover:text-[#710FE5]"
    }`;

  return (
    <nav className="sticky top-3 z-40 mx-auto flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between rounded-full border border-[#CAC3D8]/50 bg-white/85 px-5 py-3 shadow-[0_10px_30px_-5px_rgba(20,18,63,0.08)] backdrop-blur-xl sm:px-6">
      <Link to="/" className="group flex items-center gap-2" onClick={() => setMenuOpen(false)}>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#14123F] via-[#5B21D9] to-[#FF3D9A] text-lg font-extrabold text-white shadow-sm">W</span>
        <span className="font-heading text-xl font-bold tracking-tight text-[#171542]">WebBrave<span className="text-[#710FE5]">.</span></span>
      </Link>

      <div className="hidden items-center gap-7 md:flex">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>{link.label}</NavLink>
        ))}
      </div>

      <a href="#contact" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(139,61,255,0.25)] transition hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(139,61,255,0.35)] active:scale-95 sm:inline-flex">
        Get Free Quote <span aria-hidden="true">→</span>
      </a>

      <button type="button" className="rounded-full border border-[#E8E5F5] px-3 py-2 text-sm font-semibold text-[#171542] md:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
        {menuOpen ? "Close" : "Menu"}
      </button>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.65rem)] mx-1 flex flex-col gap-4 rounded-3xl border border-[#E8E5F5] bg-white p-5 shadow-xl md:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#FF3D9A] px-5 py-3 text-center text-sm font-semibold text-white">Get Free Quote →</a>
        </div>
      )}
    </nav>
  );
}

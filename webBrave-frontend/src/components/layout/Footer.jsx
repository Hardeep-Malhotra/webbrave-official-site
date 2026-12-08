import { Link } from "react-router-dom";

const quickLinks = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Courses", "/courses"], ["Contact Us", "/contact"]
];
const serviceLinks = ["Custom Web Dev", "E-Commerce Systems", "UI/UX Design Systems", "Web App Architecture", "Maintenance & Support"];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#171542] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="block font-heading text-2xl font-extrabold tracking-tight">WebBrave Solutions<span className="text-[#FFD9E3]">.</span></Link>
            <p className="max-w-sm text-sm leading-6 text-[#E2DFFF]/80">Engineering modern digital dominance. We build high-throughput digital platforms and cultivate the next generation of full-stack engineers.</p>
            <div className="flex items-center gap-2 pt-2">
              {["X", "in", "⌘", "◎", "▶"].map((social) => <a key={social} href="#" aria-label={`WebBrave social ${social}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-white/20">{social}</a>)}
            </div>
          </div>
          <div><h3 className="mb-4 font-heading font-semibold">Quick Links</h3><ul className="space-y-3 text-sm text-[#E2DFFF]/80">{quickLinks.map(([label, to]) => <li key={to}><Link className="transition hover:text-white" to={to}>{label}</Link></li>)}</ul></div>
          <div><h3 className="mb-4 font-heading font-semibold">Services</h3><ul className="space-y-3 text-sm text-[#E2DFFF]/80">{serviceLinks.map((label) => <li key={label}><Link className="transition hover:text-white" to="/services">{label}</Link></li>)}</ul></div>
          <div><h3 className="mb-4 font-heading font-semibold">Contact</h3><ul className="space-y-4 text-sm text-[#E2DFFF]/80"><li>⌖ <span className="ml-1">100 Innovation Way, Suite 400<br />Boston, MA 02110</span></li><li>☎ <a className="ml-1 hover:text-white" href="tel:+15558327283">+1 (555) 832-7283</a></li><li>✉ <a className="ml-1 hover:text-white" href="mailto:hello@webbrave.studio">hello@webbrave.studio</a></li></ul></div>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#E2DFFF]/70 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-x-5 gap-y-2"><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><Link to="/courses">Academy Curriculum</Link><a href="#">Client Portal</a><a href="#">Careers</a><a href="#">System Status</a></div>
          <p>© {new Date().getFullYear()} WebBrave Solutions & Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

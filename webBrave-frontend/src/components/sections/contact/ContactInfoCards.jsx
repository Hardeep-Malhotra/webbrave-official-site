import React from "react";

const items = [
  {icon:"☎",title:"Call & WhatsApp",detail:"+1 (555) 832-7283",sub:"Mon - Fri: 8:00 AM – 6:00 PM EST",href:"tel:+15558327283"},
  {icon:"✉",title:"Direct Email",detail:"hello@webbrave.studio",sub:"We typically respond within one business day",href:"mailto:hello@webbrave.studio"},
  {icon:"⌖",title:"Studio & Academy HQ",detail:"100 Innovation Way, Suite 400",sub:"Boston, MA 02110",href:"#"},
];
export default function ContactInfoCards() {
  return <section id="contact-details" className="bg-white py-12 md:py-16">
    <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:px-8 md:grid-cols-3 lg:px-12">
      {items.map(item=><a key={item.title} href={item.href} className="group rounded-3xl border border-[#E8E5F5] bg-[#FCF8FF] p-7 transition hover:-translate-y-1 hover:border-[#8B3DFF] hover:shadow-xl">
        <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F2FF] text-2xl text-[#5B21D9]">{item.icon}</span>
        <h2 className="font-heading text-lg font-semibold text-[#171542]">{item.title}</h2>
        <p className="mt-2 break-words font-semibold text-[#5B21D9]">{item.detail}</p>
        <p className="mt-2 text-sm leading-6 text-[#706A7C]">{item.sub}</p>
      </a>)}
    </div>
  </section>;
}

const milestones = [
  {
    number: "01",
    label: "The idea",
    title: "Start with a better question",
    description:
      "Every meaningful product begins by understanding a real problem. We bring curiosity, research, and clear thinking to the table before choosing the technology.",
    tag: "Understand the why",
  },
  {
    number: "02",
    label: "The craft",
    title: "Turn ideas into working experiences",
    description:
      "We shape ideas through thoughtful design and modern engineering, focusing on usability, performance, maintainability, and measurable outcomes.",
    tag: "Design & engineer",
  },
  {
    number: "03",
    label: "The impact",
    title: "Keep learning. Keep moving forward.",
    description:
      "Launch is a beginning, not an ending. We improve what we build, share what we learn, and help people grow through practical technology experience.",
    tag: "Learn & evolve",
  },
];

function StoryTimeline() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[.22em] text-[#8b3dff]">Our story</span>
          <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight text-[#171542] sm:text-4xl lg:text-5xl">
            Built on curiosity. <span className="bg-gradient-to-r from-[#4200b0] to-[#ff3d9a] bg-clip-text text-transparent">Driven by progress.</span>
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Our journey is guided by a simple belief: great technology starts
            with people and gets better through continuous learning.
          </p>
        </div>

        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-[#4200b0]/10 via-[#8b3dff]/60 to-[#ff3d9a]/10 lg:block" />
          {milestones.map((item) => (
            <article key={item.number} className="relative rounded-3xl border border-white bg-white/80 p-7 shadow-[0_15px_50px_rgba(39,20,90,.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(66,0,176,.12)]">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4200b0] to-[#a43dff] font-heading text-xl font-extrabold text-white shadow-lg shadow-[#5b21d9]/20">
                {item.number}
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[.18em] text-[#ff3d9a]">{item.label}</p>
              <h3 className="font-heading mt-3 text-xl font-bold leading-snug text-[#171542]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
              <div className="mt-7 inline-flex rounded-full bg-[#f4edff] px-4 py-2 text-xs font-bold text-[#5b21d9]">{item.tag}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StoryTimeline;

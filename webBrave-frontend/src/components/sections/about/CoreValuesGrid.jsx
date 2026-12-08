const values = [
  {
    icon: "◎",
    title: "People first",
    description: "We listen, collaborate, and make decisions around the people who use, build, and depend on our work.",
    tint: "from-[#4200b0] to-[#8b3dff]",
  },
  {
    icon: "✦",
    title: "Purposeful innovation",
    description: "We choose technology to solve meaningful problems—not simply because a tool is new or trending.",
    tint: "from-[#8b3dff] to-[#ff3d9a]",
  },
  {
    icon: "⌘",
    title: "Engineering quality",
    description: "We value clean architecture, thoughtful details, performance, accessibility, and dependable delivery.",
    tint: "from-[#17123f] to-[#5b21d9]",
  },
  {
    icon: "↗",
    title: "Continuous growth",
    description: "We stay curious, share knowledge, welcome feedback, and keep improving our craft together.",
    tint: "from-[#c026d3] to-[#ff3d9a]",
  },
];

function CoreValuesGrid() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#8b3dff]/10 blur-[90px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[.22em] text-[#8b3dff]">What guides us</span>
          <h2 className="font-heading mt-4 text-3xl font-extrabold leading-tight text-[#171542] sm:text-4xl lg:text-5xl">
            Values that shape every <span className="bg-gradient-to-r from-[#4200b0] to-[#ff3d9a] bg-clip-text text-transparent">line of work.</span>
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            The tools may change. The principles behind good work should not.
            These values guide how we partner with clients, approach challenges,
            and create learning experiences.
          </p>

          <div className="mt-9 rounded-3xl bg-gradient-to-br from-[#1b1450] to-[#4200b0] p-7 text-white shadow-xl shadow-[#4200b0]/15">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff9acb]">Our mission</p>
            <p className="font-heading mt-4 text-xl font-bold leading-relaxed">
              Make modern technology more useful, accessible, and empowering for businesses and learners.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((value, index) => (
            <article key={value.title} className={`rounded-3xl border border-slate-100 bg-[#fcfaff] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${index % 2 === 1 ? "sm:translate-y-8" : ""}`}>
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${value.tint} text-2xl text-white shadow-lg`}>
                {value.icon}
              </div>
              <h3 className="font-heading mt-6 text-lg font-bold text-[#171542]">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoreValuesGrid;

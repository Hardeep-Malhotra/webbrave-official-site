import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";

import StoryTimeline from "../components/sections/about/StoryTimeline";
import CoreValuesGrid from "../components/sections/about/CoreValuesGrid";
import TechStackStrip from "../components/sections/about/TechStackStrip";
import CultureBanner from "../components/sections/about/CultureBanner";
import CTABanner from "../components/common/CTABanner";

function About() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fcf8ff] text-[#171542]">
      <TopUtilityBar />
      <Navbar />

      <main>
        {/* ABOUT HERO */}
        <section className="relative isolate overflow-hidden px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
          <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#8b3dff]/15 blur-[100px]" />
          <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-[#ff3d9a]/15 blur-[100px]" />

          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#5b21d9]/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#5b21d9] shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#ff3d9a]" />
                Who We Are
              </span>

              <h1 className="font-heading mt-7 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#171542] sm:text-5xl lg:text-6xl">
                We turn bold ideas into{" "}
                <span className="bg-gradient-to-r from-[#4200b0] via-[#8b3dff] to-[#ff3d9a] bg-clip-text text-transparent">
                  meaningful digital experiences.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                WebBrave brings together modern web engineering, thoughtful
                product design, and practical technology education. We help
                businesses move forward with digital products built for people
                and prepared for growth.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#4200b0] to-[#ff3d9a] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#5b21d9]/20 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Explore Our Services <span className="ml-2">→</span>
                </a>
                <a
                  href="/courses"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-[#171542] shadow-sm transition hover:-translate-y-1 hover:border-[#8b3dff]/40"
                >
                  Discover the Academy
                </a>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-7">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#4200b0]">01</p>
                  <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">Think boldly</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#4200b0]">02</p>
                  <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">Build thoughtfully</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#4200b0]">03</p>
                  <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">Grow together</p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#8b3dff]/25 via-white to-[#ff3d9a]/25 blur-xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-[0_25px_80px_rgba(66,0,176,.14)] backdrop-blur-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[.18em] text-[#8b3dff]">The WebBrave mindset</p>
                    <p className="font-heading mt-1 text-lg font-bold text-[#171542]">Learn. Build. Lead.</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">Always evolving</span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="col-span-2 rounded-2xl bg-gradient-to-br from-[#1b1450] to-[#4200b0] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-widest text-white/65">Our purpose</span>
                      <span className="text-2xl">✦</span>
                    </div>
                    <p className="font-heading mt-8 max-w-sm text-2xl font-bold leading-snug">
                      Technology should create opportunity, not complexity.
                    </p>
                    <p className="mt-3 text-sm leading-6 text-white/70">For businesses. For learners. For what comes next.</p>
                  </div>

                  <div className="rounded-2xl border border-[#8b3dff]/10 bg-[#f5efff] p-5">
                    <span className="text-2xl">⌘</span>
                    <p className="font-heading mt-5 font-bold text-[#171542]">Engineering</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">Reliable digital foundations built with care.</p>
                  </div>
                  <div className="rounded-2xl border border-[#ff3d9a]/10 bg-[#fff0f7] p-5">
                    <span className="text-2xl">✧</span>
                    <p className="font-heading mt-5 font-bold text-[#171542]">Education</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">Practical learning shaped around real work.</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4200b0] to-[#ff3d9a] text-lg text-white">W</div>
                  <div>
                    <p className="text-sm font-bold text-[#171542]">WebBrave Solutions</p>
                    <p className="text-xs text-slate-500">Build what moves you forward.</p>
                  </div>
                  <span className="ml-auto text-xl text-[#8b3dff]">↗</span>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white bg-white/90 px-5 py-3 shadow-xl backdrop-blur sm:block">
                <p className="text-xs font-semibold text-slate-500">Our approach</p>
                <p className="font-heading text-sm font-extrabold text-[#4200b0]">People + Purpose + Technology</p>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#17123f] px-7 py-10 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#ff78bd]">More than a digital agency</p>
              <h2 className="font-heading mt-4 text-2xl font-bold leading-snug sm:text-3xl">
                We create digital solutions and help people gain the skills to create them.
              </h2>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 lg:mt-0">
              Our work connects two worlds: delivering useful technology for
              organizations and nurturing the next generation of builders
              through hands-on learning.
            </p>
          </div>
        </section>

        <StoryTimeline />
        <CoreValuesGrid />
        <TechStackStrip />
        <CultureBanner />

        <section className="px-5 pb-20 pt-8 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <CTABanner />
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

export default About;

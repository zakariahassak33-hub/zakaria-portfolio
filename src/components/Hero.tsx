import React from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ParticlePortrait } from './ParticlePortrait';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden bg-[#09090b] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern bg-grid-mask pointer-events-none absolute inset-0"
      />

      {/* Ambient orange & crimson radial pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-orange-500/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/6 bottom-0 h-80 w-80 rounded-full bg-red-600/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-medium text-orange-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
            </span>
            <MapPin className="h-3.5 w-3.5 text-orange-400" />
            <span>{PORTFOLIO_DATA.location} · UMBB Computer Science</span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-bold tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
            {PORTFOLIO_DATA.name}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-orange-400 via-orange-300 to-red-400 bg-clip-text font-display text-lg font-semibold tracking-tight text-transparent sm:text-2xl">
            {PORTFOLIO_DATA.title}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PORTFOLIO_DATA.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(249,115,22,0.28)] transition-all hover:from-orange-400 hover:to-orange-500 hover:shadow-[0_0_36px_rgba(249,115,22,0.42)] focus:outline-none focus:ring-2 focus:ring-orange-500/60"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/75 px-6 py-3.5 text-sm font-semibold text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all hover:border-orange-500/50 hover:bg-zinc-900 hover:text-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Confirmed focus areas strip */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Focus:
            </span>
            {PORTFOLIO_DATA.focusPillars.map((pillar) => (
              <span
                key={pillar}
                className="rounded-md border border-white/10 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-300"
              >
                {pillar}
              </span>
            ))}
          </div>

          {/* Subtle vertical scroll indicator */}
          <div className="mt-10 hidden items-center gap-3 sm:inline-flex">
            <div className="relative h-8 w-[2px] overflow-hidden rounded-full bg-zinc-800">
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-orange-500 to-orange-400" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Scroll to dissolve particles
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ParticlePortrait portraitUrl={PORTFOLIO_DATA.portraitUrl} name={PORTFOLIO_DATA.name} />
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

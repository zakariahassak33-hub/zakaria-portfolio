import React from 'react';
import { MapPin, User, GraduationCap, Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              label="About Me"
              title="Building practical software & AI automation workflows."
              icon={<User className="h-3.5 w-3.5" />}
            />

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/60 px-3.5 py-2 text-xs font-medium text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-orange-500" />
                <span>Based in {PORTFOLIO_DATA.location}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/60 px-3.5 py-2 text-xs font-medium text-zinc-300">
                <GraduationCap className="h-3.5 w-3.5 text-orange-500" />
                <span>CS Student @ UMBB</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="p-7 sm:p-9">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <Compass className="h-3.5 w-3.5 text-orange-400" />
                <span>Background &amp; Direction</span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PORTFOLIO_DATA.about}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
                {PORTFOLIO_DATA.focusPillars.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/5 bg-zinc-950/70 px-3 py-2.5 text-xs font-medium text-zinc-300"
                  >
                    <span className="mb-1 block h-1 w-4 rounded-full bg-orange-500/80" />
                    {item}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

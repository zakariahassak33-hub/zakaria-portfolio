import React from 'react';
import { GraduationCap, Languages, Calendar, BookOpen, MapPin, Shield } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export const EducationLanguages: React.FC = () => {
  const hasLanguages = PORTFOLIO_DATA.languages.length > 0;

  return (
    <section id="education" className="relative bg-[#09090b] py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeader
            index="05"
            label="Education"
            title="Academic Background"
            icon={<GraduationCap className="h-3.5 w-3.5" />}
          />

          <SpotlightCard className="mt-8 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-100 sm:text-2xl">
                  {PORTFOLIO_DATA.education.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-orange-400">
                  {PORTFOLIO_DATA.education.university}
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-orange-500" />
                  <span>{PORTFOLIO_DATA.education.location}</span>
                </div>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10">
                <BookOpen className="h-5 w-5 text-orange-400" />
              </div>
            </div>

            {(PORTFOLIO_DATA.education.academicYear || PORTFOLIO_DATA.education.expectedGraduation) && (
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                {PORTFOLIO_DATA.education.academicYear && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-zinc-950/70 px-4 py-3 text-xs text-zinc-300">
                    <Calendar className="h-4 w-4 shrink-0 text-orange-500" />
                    <span>{PORTFOLIO_DATA.education.academicYear}</span>
                  </div>
                )}
                {PORTFOLIO_DATA.education.expectedGraduation && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-zinc-950/70 px-4 py-3 text-xs text-zinc-300">
                    <GraduationCap className="h-4 w-4 shrink-0 text-orange-500" />
                    <span>{PORTFOLIO_DATA.education.expectedGraduation}</span>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Core Focus
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PORTFOLIO_DATA.education.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>

        <div className="lg:col-span-5">
          {hasLanguages ? (
            <>
              <SectionHeader
                index="06"
                label="Communication"
                title="Languages"
                icon={<Languages className="h-3.5 w-3.5" />}
              />

              <div className="mt-8 space-y-3">
                {PORTFOLIO_DATA.languages.map((lang) => (
                  <SpotlightCard key={lang.name} className="px-5 py-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-orange-500" />
                        <span className="font-display text-base font-semibold text-zinc-100">
                          {lang.name}
                        </span>
                      </div>
                      <span className="rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                        {lang.level}
                      </span>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </>
          ) : (
            <>
              <SectionHeader
                index="06"
                label="Approach"
                title="Engineering Principles"
                icon={<Shield className="h-3.5 w-3.5" />}
              />

              <div className="mt-8 space-y-3">
                {PORTFOLIO_DATA.engineeringPrinciples.map((item) => (
                  <SpotlightCard key={item.title} className="p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                      <div>
                        <h3 className="font-display text-sm font-semibold text-zinc-100">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

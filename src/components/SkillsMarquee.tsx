import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'Programming',
  'Frontend Development',
  'Development Tools',
  'AI & Automation',
];

export const SkillsMarquee: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillItem['category']>('All');
  const items = PORTFOLIO_DATA.skills;
  // Duplicate items for seamless infinite horizontal loop
  const duplicated = [...items, ...items];

  return (
    <section id="skills" className="relative bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            label="Tech Stack"
            title="Skills & Technologies"
            description="Core languages, frontend tools, development environment, and AI automation workflows. Hover the strip to pause."
            icon={<Cpu className="h-3.5 w-3.5" />}
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Highlight skill category">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-orange-500/60 bg-orange-500/15 text-orange-300 shadow-[0_0_14px_rgba(249,115,22,0.18)]'
                      : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="marquee-wrapper marquee-mask relative mt-12 overflow-hidden py-4">
        <div className="animate-marquee flex items-center gap-4">
          {duplicated.map((skill, idx) => {
            const isHighlighted = activeCategory === 'All' || skill.category === activeCategory;
            return (
              <div
                key={`${skill.name}-${skill.category}-${idx}`}
                className={`group flex shrink-0 items-center gap-3.5 rounded-xl border px-5 py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-300 ${
                  isHighlighted
                    ? 'border-white/10 bg-[#111114]/90 opacity-100 hover:border-orange-500/60 hover:bg-zinc-900 hover:shadow-[0_0_24px_rgba(249,115,22,0.14)]'
                    : 'border-white/5 bg-zinc-950/60 opacity-35'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    activeCategory !== 'All' && isHighlighted
                      ? 'bg-orange-400 shadow-[0_0_8px_rgba(249,115,22,0.8)]'
                      : 'bg-orange-500/70 group-hover:bg-orange-400'
                  }`}
                />
                <div>
                  <div className="font-display text-sm font-semibold text-zinc-100 transition-colors group-hover:text-orange-300">
                    {skill.name}
                  </div>
                  <div className="font-mono text-[10px] tracking-wide text-zinc-500">
                    {skill.category}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

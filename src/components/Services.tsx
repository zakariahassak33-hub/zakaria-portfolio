import React from 'react';
import { Bot, Layout, Sparkles, Terminal, Workflow } from 'lucide-react';
import { PORTFOLIO_DATA, ServiceItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<ServiceItem['iconKey'], React.ReactNode> = {
  workflow: <Workflow className="h-5 w-5 text-orange-400" />,
  bot: <Bot className="h-5 w-5 text-orange-400" />,
  sparkles: <Sparkles className="h-5 w-5 text-orange-400" />,
  layout: <Layout className="h-5 w-5 text-orange-400" />,
  terminal: <Terminal className="h-5 w-5 text-orange-400" />,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="04"
          label="Areas of Interest"
          title="What I Focus On"
          description="Technical domains I am actively exploring, studying, and building projects around."
          icon={<Sparkles className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {PORTFOLIO_DATA.services.map((service) => (
            <div
              key={service.title}
              className={service.spanWide ? 'md:col-span-3' : 'md:col-span-2'}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10">
                    {ICON_MAP[service.iconKey]}
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    <span className="text-orange-400">{service.index}</span>
                    <span>·</span>
                    <span>{service.tag}</span>
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

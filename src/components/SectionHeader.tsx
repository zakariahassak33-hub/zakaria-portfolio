import React from 'react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  title,
  description,
  icon,
}) => {
  return (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-1 text-xs font-medium tracking-wider text-orange-400">
        {icon}
        <span className="font-mono text-[11px] text-zinc-500">{index}</span>
        <span className="text-zinc-600">//</span>
        <span className="uppercase">{label}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{description}</p>
      )}
    </div>
  );
};

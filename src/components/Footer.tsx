import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {PORTFOLIO_DATA.name}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>{PORTFOLIO_DATA.location}</span>
          <a
            href="#hero-section"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2.5 py-1 text-zinc-400 transition-colors hover:border-orange-500/40 hover:text-orange-400"
          >
            <ArrowUp className="h-3 w-3" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
};

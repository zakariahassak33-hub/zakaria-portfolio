import React from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Clock,
  ArrowRight,
  ShieldCheck,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="03"
          label="Selected Work"
          title="Projects & Automation Systems"
          description="Practical systems and workflow architectures built around n8n, AI agents, and resilient pipelines."
          icon={<FolderGit2 className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <SpotlightCard key={project.id} className="flex flex-col justify-between p-6 sm:p-8">
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                        Project 0{idx + 1}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-50">
                        {project.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
                      <Clock className="h-3 w-3" />
                      {project.status}
                    </span>
                  </div>

                  {/* Architecture Flow Overview */}
                  <div className="mt-6 rounded-xl border border-white/10 bg-zinc-950/80 p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      <GitBranch className="h-3 w-3 text-orange-400" />
                      <span>Workflow Pipeline Overview</span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {project.architectureFlow.map((node, nodeIdx) => (
                        <React.Fragment key={node}>
                          <span className="rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200">
                            {node}
                          </span>
                          {nodeIdx < project.architectureFlow.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-orange-500/70" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.guardrailNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-orange-500/20 bg-orange-500/5 px-3.5 py-2.5 text-xs text-orange-200/90">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                      <span>{project.guardrailNote}</span>
                    </div>
                  )}

                  <div className="mt-5 rounded-xl border border-white/5 bg-zinc-950/60 p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      My Contribution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {project.contribution}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-orange-500/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.githubUrl || project.liveUrl || project.statusNote) && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    {project.statusNote && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        {project.statusNote}
                      </span>
                    )}

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="flex items-center gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-orange-400"
                          >
                            <Github className="h-4 w-4" />
                            Source
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-orange-400"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0" />
    </section>
  );
};

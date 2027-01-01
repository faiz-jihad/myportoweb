import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { StudioFooter } from '../components/StudioFooter';

export const CaseFilePage: React.FC = () => {
  const { projects, activeSlug, navigate } = usePortfolio();
  const idx = projects.findIndex((p) => p.slug === activeSlug);
  const project = idx >= 0 ? projects[idx] : projects[0];
  const nextProject =
    projects.length > 1 ? projects[(Math.max(idx, 0) + 1) % projects.length] : null;

  if (!project) {
    return (
      <div className="min-h-screen pt-[68px] flex flex-col items-center justify-center p-10">
        <p className="font-bold text-2xl">Project not found.</p>
        <button type="button" onClick={() => navigate('work')} className="jr-btn mt-5">
          Back to Work
        </button>
      </div>
    );
  }

  return (
    <div className="pt-[68px] min-h-screen">
      <section className="py-14 sm:py-20">
        <div className="wrap">
          <button
            type="button"
            onClick={() => navigate('work')}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--ink)] bg-transparent border-0 p-0 cursor-pointer mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            <span>{project.caseFileNumber}</span>
            <span>·</span>
            <span>{project.location}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="jr-display mt-3">{project.title}</h1>
          <p className="text-lg text-[var(--ink-2)] mt-4 max-w-[56ch]">{project.summary}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="jr-btn"
              >
                <span>Open live / repo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Bento Hero Visual + Metrics */}
      <section className="pb-16">
        <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="jr-bento-tile lg:col-span-8 aspect-[16/10] bg-[var(--surface-2)]">
            {project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full p-10 flex flex-col justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {project.caseFileNumber}
                </span>
                <div className="jr-display !text-5xl text-[var(--ink)]">{project.title}</div>
                <span className="text-sm text-[var(--muted)]">{project.category}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            <div className="jr-bento-tile p-6 flex flex-col justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                Client / Context
              </span>
              <div className="font-bold text-xl mt-2">{project.client}</div>
              <div className="text-sm text-[var(--muted)] mt-1">{project.category}</div>
            </div>

            <div className="jr-bento-tile p-6 space-y-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between border-b border-[var(--line)] pb-2.5 last:border-0 last:pb-0">
                  <span className="text-xs uppercase tracking-wider text-[var(--muted)]">
                    {m.label}
                  </span>
                  <span className="font-bold text-sm">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bento Story Breakdown */}
      <section className="pb-20">
        <div className="wrap grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { num: '01', title: 'Problem', text: project.problem },
            { num: '02', title: 'Build / Fix', text: project.fix },
            { num: '03', title: 'Outcome', text: project.outcome },
          ].map((block) => (
            <div key={block.num} className="jr-bento-tile p-7 flex flex-col justify-between min-h-[220px]">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                {block.num} · {block.title}
              </span>
              <p className="text-[15px] text-[var(--ink-2)] leading-relaxed mt-5">
                {block.text}
              </p>
            </div>
          ))}
        </div>

        {nextProject && (
          <div className="wrap mt-16 pt-10 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Next project
              </span>
              <div className="jr-display !text-3xl sm:!text-5xl mt-1">{nextProject.title}</div>
            </div>
            <button
              type="button"
              onClick={() => navigate('case', nextProject.slug)}
              className="jr-btn"
            >
              <span>Open next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      <StudioFooter />
    </div>
  );
};

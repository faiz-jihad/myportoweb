import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectStatus } from '../data/projects';
import { StudioFooter } from '../components/StudioFooter';

const STATUS_FILTERS: { id: 'all' | ProjectStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'soon', label: 'In Progress' },
  { id: 'redacted', label: 'Private' },
];

export const WorkPage: React.FC = () => {
  const { projects, navigate } = usePortfolio();
  const [filter, setFilter] = useState<'all' | ProjectStatus>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, filter, query]);

  return (
    <div className="pt-[68px] min-h-screen">
      <section className="py-16 sm:py-24 border-b border-[var(--line)]">
        <div className="wrap flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              Archive · {projects.length} Builds
            </span>
            <h1 className="jr-display mt-3">All Projects.</h1>
            <p className="text-[var(--muted)] mt-4 max-w-[46ch]">
              Live web apps, hackathons, backend engines, and AI prototypes from GitHub.
            </p>
          </div>
        </div>
      </section>

      <section className="py-6 border-b border-[var(--line)] sticky top-[68px] z-30 backdrop-blur-md bg-[var(--bg)]/85">
        <div className="wrap flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[38px] px-4 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                  filter === f.id
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                    : 'bg-transparent text-[var(--ink)] border-[var(--line-2)] hover:border-[var(--ink)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, stack, year..."
              className="w-full min-h-[40px] pl-10 pr-3 rounded-lg bg-[var(--surface)] border border-[var(--line-2)] text-[var(--ink)] text-sm focus:outline-none focus:border-[var(--ink)]"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap">
          {filtered.length === 0 ? (
            <div className="jr-bento-tile p-12 text-center">
              <p className="font-bold text-xl">No matching projects.</p>
              <p className="text-[var(--muted)] mt-2 text-sm">Try a different keyword or filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filtered.map((project) => (
                <article key={project.id} className="jr-bento-tile flex flex-col group">
                  <button
                    type="button"
                    onClick={() => navigate('case', project.slug)}
                    className="w-full aspect-[16/10] border-0 p-0 cursor-pointer overflow-hidden text-left relative"
                  >
                    {project.imageUrl ? (
                      project.imageUrl.includes('sera-logo') ||
                      project.imageUrl.includes('/logos/') ? (
                        <div className="w-full h-full bg-[#F6F4F0] flex items-center justify-center p-10 transition-transform duration-700 group-hover:scale-[1.03]">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      ) : (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )
                    ) : (
                      <div
                        className="w-full h-full p-6 flex flex-col justify-between relative text-white overflow-hidden"
                        style={{
                          background: `radial-gradient(circle at 85% 18%, ${project.accentColor}45 0%, transparent 55%), linear-gradient(135deg, #161618 0%, #0E0E10 100%)`,
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-[0.07]"
                          style={{
                            backgroundImage:
                              'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                          }}
                        />
                        <div className="relative flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-white/60">
                          <span>{project.caseFileNumber}</span>
                          <span>{project.year}</span>
                        </div>
                        <div className="relative">
                          <div className="jr-display !text-[clamp(1.9rem,3vw,2.6rem)] !leading-[0.88] text-white">
                            {project.title}
                          </div>
                          <div className="mt-2 text-xs text-white/65 line-clamp-1">
                            {project.category}
                          </div>
                        </div>
                        <div className="relative grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                          {project.metrics.slice(0, 3).map((m) => (
                            <div key={m.label} className="min-w-0">
                              <div className="text-[9px] font-mono uppercase tracking-wider text-white/45 truncate">
                                {m.label}
                              </div>
                              <div className="text-[11px] font-semibold text-white/90 truncate">
                                {m.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="font-extrabold text-2xl mt-2 tracking-tight">
                      <button
                        type="button"
                        onClick={() => navigate('case', project.slug)}
                        className="bg-transparent border-0 p-0 text-inherit cursor-pointer hover:opacity-75 transition-opacity text-left"
                      >
                        {project.title}
                      </button>
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-2 flex-1">{project.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((t) => (
                        <span key={t} className="text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--line)] text-[var(--ink-2)]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-[var(--line)] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigate('case', project.slug)}
                        className="link-noir"
                      >
                        Open case →
                      </button>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)] no-underline"
                        >
                          <span>Visit</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <StudioFooter />
    </div>
  );
};

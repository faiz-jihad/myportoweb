import React from 'react';
import type { ProjectItem } from '../data/projects';

const THEME_PALETTES: Record<
  ProjectItem['surfaceTheme'],
  { bg: string; fg: string; muted: string; panel: string }
> = {
  noir: { bg: '#0E0A09', fg: '#F6E4C2', muted: '#A8977C', panel: '#1E1614' },
  cream: { bg: '#F4EAD5', fg: '#14100E', muted: '#695C4D', panel: '#E6D6B7' },
  crimson: { bg: '#7E1311', fg: '#F6E4C2', muted: '#E6CFA8', panel: '#590C0B' },
  forest: { bg: '#143A2C', fg: '#F6E4C2', muted: '#CFE0D7', panel: '#0D271D' },
  slate: { bg: '#14232E', fg: '#F6E4C2', muted: '#B8C9D4', panel: '#0C1720' },
};

/**
 * Renders an authentic laptop + overlapping phone preview frame for any project.
 * If the admin uploaded/specified an imageUrl, it renders cleanly inside the screen chrome.
 * Otherwise, it synthesizes a high-craft noir editorial site preview tailored to the project!
 */
export const ProjectMockup: React.FC<{
  project: ProjectItem;
  compact?: boolean;
}> = ({ project, compact = false }) => {
  const pal = THEME_PALETTES[project.surfaceTheme] || THEME_PALETTES.noir;

  return (
    <div className={`relative select-none ${compact ? 'pb-4 pr-3' : 'pb-8 pr-4 md:pr-6'}`}>
      {/* Laptop Desktop Frame */}
      <div
        className="relative w-full aspect-[16/10] rounded-[5px] border-2 border-[#0E0A09] overflow-hidden shadow-[0_18px_40px_rgba(14,10,9,0.45)]"
        style={{ background: pal.bg, color: pal.fg }}
      >
        {/* Minimal browser chrome */}
        <div
          className="flex items-center justify-between px-3 py-1.5 border-b"
          style={{ borderColor: `${pal.fg}20`, background: pal.panel }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full opacity-60" style={{ background: project.accentColor }} />
            <span className="w-2 h-2 rounded-full opacity-35" style={{ background: pal.fg }} />
            <span className="w-2 h-2 rounded-full opacity-20" style={{ background: pal.fg }} />
          </div>
          <span className="font-ui text-[10px] tracking-wider uppercase opacity-70 truncate max-w-[60%]">
            {project.slug}.com
          </span>
          <span className="font-ui text-[10px] font-semibold opacity-70">{project.year}</span>
        </div>

        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} live screenshot`}
            className="w-full h-[calc(100%-26px)] object-cover object-top"
          />
        ) : (
          <div className="relative w-full h-[calc(100%-26px)] p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden">
            {/* Editorial Accent Stripe */}
            <div
              className="absolute top-0 right-0 w-[34%] h-full opacity-18 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 70% 35%, ${project.accentColor}, transparent 72%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span
                className="font-ui text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded-[2px]"
                style={{ background: project.accentColor, color: '#FFFBF2' }}
              >
                {project.caseFileNumber}
              </span>
              <span className="font-ui text-[10px] sm:text-xs opacity-70">{project.location}</span>
            </div>

            <div className="relative z-10 max-w-[78%]">
              <h4
                className={`font-display font-black leading-[0.92] tracking-[-0.03em] ${
                  compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl lg:text-[2.85rem]'
                }`}
              >
                {project.title}
              </h4>
              <p
                className={`font-ui mt-2 leading-snug opacity-85 ${
                  compact ? 'text-[11px] line-clamp-2' : 'text-xs sm:text-sm line-clamp-2'
                }`}
              >
                {project.summary}
              </p>
            </div>

            <div
              className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t"
              style={{ borderColor: `${pal.fg}22` }}
            >
              {project.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <div className="font-ui text-[9px] uppercase tracking-wider opacity-60">
                    {m.label}
                  </div>
                  <div className="font-display font-bold text-xs sm:text-sm mt-0.5 truncate">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Overlapping Mobile Phone Frame */}
      <div
        className={`absolute right-0 bottom-0 aspect-[9/19] rounded-[12px] border-[3px] sm:border-[4px] border-[#0E0A09] overflow-hidden shadow-[0_14px_30px_rgba(14,10,9,0.55)] ${
          compact ? 'w-[22%]' : 'w-[20.5%]'
        }`}
        style={{ background: pal.panel, color: pal.fg }}
      >
        <div className="w-8 h-1 rounded-full bg-[#0E0A09]/50 mx-auto mt-1.5" />
        {project.imageUrl ? (
          <div className="relative w-full h-[calc(100%-12px)] mt-1 overflow-hidden">
            <img
              src={project.imageUrl}
              alt={`${project.title} mobile`}
              className="w-full h-full object-cover object-left-top opacity-90"
            />
            <div
              className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#0E0A09] via-[#0E0A09]/70 to-transparent"
            >
              <div
                className="py-0.5 text-center font-ui text-[7px] font-bold uppercase tracking-wider rounded-[2px]"
                style={{ background: project.accentColor, color: '#FFFBF2' }}
              >
                Live
              </div>
            </div>
          </div>
        ) : (
          <div className="p-2 sm:p-2.5 flex flex-col justify-between h-[calc(100%-12px)]">
            <div className="mt-1">
              <div
                className="h-1 w-6 rounded-full mb-1.5"
                style={{ background: project.accentColor }}
              />
              <div className="font-display font-black text-[9px] sm:text-[11px] leading-[1.02]">
                {project.title}
              </div>
            </div>
            <div className="space-y-1">
              <div className="h-1 rounded-full opacity-25" style={{ background: pal.fg }} />
              <div className="h-1 w-3/4 rounded-full opacity-20" style={{ background: pal.fg }} />
              <div
                className="mt-2 py-1 text-center font-ui text-[7px] sm:text-[8px] font-bold uppercase tracking-wider rounded-[2px]"
                style={{ background: project.accentColor, color: '#FFFBF2' }}
              >
                Open
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


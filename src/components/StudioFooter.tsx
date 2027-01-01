import React from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { OWNER } from '../data/projects';
import { TrackingEyes } from './StudioHero';

export const StudioFooter: React.FC = () => {
  return (
    <footer id="jr-contact" className="border-t border-[var(--line)] py-20 sm:py-28">
      <div className="wrap flex flex-col items-center text-center">
        <TrackingEyes size="sm" />
        <span className="jr-note text-2xl text-[var(--muted)] mt-3">still watching? say hi!</span>

        <h2 className="jr-display mt-5 max-w-[14ch]">Let&apos;s Build Something Good.</h2>

        <p className="text-[var(--muted)] mt-5 max-w-[42ch]">
          Open for backend engineering, AI/ML integration, and full-stack collaborations across
          Indonesia and remote teams.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${OWNER.email}`} className="jr-btn">
            <Mail className="w-4 h-4" />
            <span>{OWNER.email}</span>
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--muted)]">
          <a
            href={OWNER.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={OWNER.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={OWNER.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>Instagram</span>
          </a>
        </div>

        <p className="mt-10 text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} {OWNER.fullName} · Indramayu, Indonesia
        </p>
      </div>
    </footer>
  );
};


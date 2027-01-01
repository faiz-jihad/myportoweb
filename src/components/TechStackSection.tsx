import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { Marquee } from './Marquee';
import { DecodeText } from './KineticText';

interface TechGroup {
  index: string;
  title: string;
  subtitle: string;
  logos: { name: string; src: string }[];
  items: string[];
}

const TECH_GROUPS: TechGroup[] = [
  {
    index: '01',
    title: 'Backend & APIs',
    subtitle: 'Predictable services, clean schemas & production endpoints.',
    logos: [
      { name: 'FastAPI', src: '/logos/fastapi.svg' },
      { name: 'Laravel', src: '/logos/laravel.svg' },
    ],
    items: ['FastAPI', 'Laravel 11/12', 'REST API', 'PostgreSQL', 'MySQL 8', 'Prisma', 'Filament v3'],
  },
  {
    index: '02',
    title: 'AI & Machine Learning',
    subtitle: 'Computer vision, graph networks & grounded LLM workflows.',
    logos: [
      { name: 'PyTorch', src: '/logos/pytorch.svg' },
      { name: 'Gemini', src: '/logos/google-gemini.svg' },
    ],
    items: ['PyTorch Geometric', 'Google Gemini', 'RAG Pipelines', 'MobileNetV2', 'Hetero R-GCN', 'Python'],
  },
  {
    index: '03',
    title: 'Frontend & Mobile',
    subtitle: 'Editorial web interfaces & cross-platform mobile apps.',
    logos: [
      { name: 'Next.js', src: '/logos/nextdotjs.svg' },
      { name: 'Flutter', src: '/logos/flutter.svg' },
    ],
    items: ['React 19', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Flutter / Dart', 'Nuxt'],
  },
  {
    index: '04',
    title: 'Cloud, DevOps & Data',
    subtitle: 'Reproducible containers, realtime DB & automated shipping.',
    logos: [
      { name: 'Docker', src: '/logos/docker.svg' },
      { name: 'Supabase', src: '/logos/supabase.svg' },
      { name: 'Vercel', src: '/logos/vercel.svg' },
    ],
    items: ['Docker', 'Supabase', 'Vercel', 'GitHub Actions', 'Firebase RTDB', 'Stripe'],
  },
];

const STACK_LOGOS = [
  { name: 'FastAPI', src: '/logos/fastapi.svg' },
  { name: 'Laravel', src: '/logos/laravel.svg' },
  { name: 'Next.js', src: '/logos/nextdotjs.svg' },
  { name: 'Flutter', src: '/logos/flutter.svg' },
  { name: 'PyTorch', src: '/logos/pytorch.svg' },
  { name: 'Gemini', src: '/logos/google-gemini.svg' },
  { name: 'Docker', src: '/logos/docker.svg' },
  { name: 'Supabase', src: '/logos/supabase.svg' },
  { name: 'Vercel', src: '/logos/vercel.svg' },
  { name: 'GitHub', src: '/logos/github.svg' },
];

export const TechStackSection: React.FC = () => {
  const { prefersReducedMotion } = usePortfolio();

  return (
    <section
      id="jr-stack"
      className="py-24 sm:py-32 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="wrap !max-w-[1180px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-serif italic text-[14px] sm:text-[15px] text-[var(--muted)] block mb-1.5">
              tools &amp; technologies I ship with
            </span>
            <h2 className="jr-display !text-[clamp(2.6rem,5.4vw,4.8rem)] !leading-[0.86] text-[var(--ink)]">
              <DecodeText text="Tech Stack." durationMs={720} />
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-[var(--ink-2)] max-w-[38ch] m-0"
          >
            A pragmatic stack across backend APIs, applied AI, mobile apps, and containerized cloud
            deployments.
          </motion.p>
        </div>

        {/* 2×2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {TECH_GROUPS.map((group, idx) => (
            <motion.article
              key={group.index}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-[20px] bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-[var(--line-2)] hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[12px] font-medium tabular-nums text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
                    {group.index}
                  </span>
                  <div className="flex items-center gap-3">
                    {group.logos.map((logo) => (
                      <img
                        key={logo.name}
                        src={logo.src}
                        alt={logo.name}
                        title={logo.name}
                        loading="lazy"
                        className="jr-tech-svg h-5 w-auto object-contain opacity-65 group-hover:opacity-100 transition-opacity"
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 jr-display !text-[clamp(1.6rem,2.4vw,2.1rem)] !leading-none text-[var(--ink)]">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--muted)]">
                  {group.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--line)]">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-[var(--line)] bg-[var(--bg)]/60 font-mono text-[11.5px] font-medium text-[var(--ink-2)] transition-colors group-hover:border-[var(--line-2)] group-hover:text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clean Monochrome Logo Strip */}
        <div className="mt-12 pt-10 border-t border-[var(--line)] flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-11 gap-y-6">
          {STACK_LOGOS.map((logo) => (
            <div
              key={logo.name}
              title={logo.name}
              className="inline-flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="jr-tech-svg h-5 w-5 object-contain"
              />
              <span className="font-mono text-[11.5px] font-medium tracking-[0.02em] text-[var(--ink)]">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Kinetic Ribbon */}
      <div className="mt-14 border-y border-[var(--line)] py-3.5 bg-[var(--surface)]/40">
        <Marquee
          items={[
            'FASTAPI',
            'LARAVEL',
            'PYTORCH',
            'GEMINI AI',
            'REACT 19',
            'NEXT.JS 14',
            'FLUTTER',
            'DOCKER',
            'SUPABASE',
          ]}
          direction="right"
          duration={28}
          itemClassName="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]"
          separator="·"
        />
      </div>
    </section>
  );
};


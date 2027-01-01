import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectItem } from '../data/projects';
import { DecodeText, ScrollRevealText } from './KineticText';

/**
 * High-impact White-Framed Bento Board with:
 * - Dramatic tilt/scale/clip scroll entrance
 * - Multi-plane vertical column parallax tied directly to scrollYProgress
 */
const WhiteBentoBoard: React.FC<{
  project: ProjectItem;
  index: number;
  secondaryImages: string[];
  colOffset: ReturnType<typeof useSpring>;
}> = ({ project, index, secondaryImages, colOffset }) => {
  const { navigate, prefersReducedMotion } = usePortfolio();
  const isEven = index % 2 === 0;
  const imgA = project.imageUrl || secondaryImages[0];
  const imgB = secondaryImages[0] || project.imageUrl;
  const imgC = secondaryImages[1] || project.imageUrl;

  return (
    <motion.article
      data-case-card={project.slug}
      style={prefersReducedMotion ? undefined : { y: colOffset }}
      initial={
        prefersReducedMotion
          ? undefined
          : {
              opacity: 0,
              y: 56,
              scale: 0.94,
              rotate: isEven ? -2 : 2,
            }
      }
      whileInView={
        prefersReducedMotion
          ? undefined
          : {
              opacity: 1,
              y: 0,
              scale: 1,
              rotate: 0,
            }
      }
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 3) * 0.08,
      }}
      className="group flex flex-col will-change-transform"
    >
      <button
        type="button"
        onClick={() => navigate('case', project.slug)}
        className="w-full bg-white p-1.5 rounded-[12px] border-0 cursor-pointer text-left shadow-[0_26px_64px_rgba(0,0,0,0.62)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-0.6deg] overflow-hidden"
      >
        <div className="grid grid-cols-2 gap-1 sm:gap-1.5">
          <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#181818] relative">
            {imgA ? (
              <img
                src={imgA}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.08]"
              />
            ) : (
              <div className="w-full h-full p-2.5 sm:p-3 flex flex-col justify-between text-white">
                <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">
                  {project.caseFileNumber}
                </span>
                <span className="jr-display !text-base sm:!text-lg leading-none">{project.title}</span>
              </div>
            )}
          </div>

          <div
            className="aspect-[4/3] rounded-[6px] p-2.5 sm:p-3 flex flex-col justify-between text-white overflow-hidden"
            style={{ background: project.accentColor }}
          >
            <span className="text-[9px] font-extrabold uppercase tracking-[0.14em] opacity-85">
              {project.year}
            </span>
            <div className="jr-display !text-[clamp(1.05rem,2vw,1.65rem)] !leading-[0.88] text-white break-words">
              {project.title}
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-12 gap-1 sm:gap-1.5">
            <div className="col-span-5 flex flex-col gap-1 sm:gap-1.5">
              <div className="flex-1 rounded-[6px] bg-[#121212] text-white p-2.5 sm:p-3 flex flex-col justify-between min-h-[76px] sm:min-h-[96px]">
                <span className="text-[9px] uppercase tracking-wider text-white/55 truncate">
                  {project.metrics[0]?.label || 'Role'}
                </span>
                <span className="font-extrabold text-[11px] sm:text-sm leading-tight break-words">
                  {project.metrics[0]?.value || project.category}
                </span>
              </div>
              <div className="flex-1 rounded-[6px] bg-[#EAE8E1] text-[#121212] p-2.5 sm:p-3 flex flex-col justify-between min-h-[70px] sm:min-h-[82px]">
                <span className="text-[9px] uppercase tracking-wider text-black/55 truncate">
                  {project.metrics[1]?.label || 'Location'}
                </span>
                <span className="font-extrabold text-[11px] sm:text-xs leading-tight break-words">
                  {project.metrics[1]?.value || project.location}
                </span>
              </div>
            </div>

            <div className="col-span-7 rounded-[6px] overflow-hidden bg-[#1D1D1D] min-h-[150px] sm:min-h-[184px] relative">
              {imgB ? (
                <img
                  src={imgB}
                  alt={`${project.title} view`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.08]"
                />
              ) : (
                <div className="w-full h-full p-3 sm:p-4 flex items-end text-white text-[11px] sm:text-xs font-medium leading-snug">
                  {project.summary}
                </div>
              )}
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-12 gap-1 sm:gap-1.5">
            <div className="col-span-7 rounded-[6px] bg-[#141414] text-white p-2.5 sm:p-3 flex flex-col justify-between min-h-[76px] sm:min-h-[86px]">
              <p className="text-[10px] sm:text-[10.5px] leading-snug text-white/80 line-clamp-3 m-0">
                {project.summary}
              </p>
            </div>
            <div className="col-span-5 rounded-[6px] overflow-hidden bg-[#222] min-h-[76px] sm:min-h-[86px]">
              {imgC ? (
                <img
                  src={imgC}
                  alt={`${project.title} detail`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.08]"
                />
              ) : (
                <div className="w-full h-full p-2.5 sm:p-3 flex items-center justify-center text-white jr-display !text-sm bg-[#1A1A1A]">
                  {project.tags[0] || 'LIVE'}
                </div>
              )}
            </div>
          </div>
        </div>
      </button>

      <div className="flex items-center justify-between pt-3.5 px-1 text-[13px]">
        <div className="truncate pr-2">
          <button
            type="button"
            onClick={() => navigate('case', project.slug)}
            className="bg-transparent border-0 p-0 text-[var(--ink)] font-bold cursor-pointer hover:opacity-75 transition-opacity"
          >
            {project.title}
          </button>
          <span className="text-[var(--muted)] ml-1.5">for {project.client}</span>
        </div>
        <span className="text-[11px] font-semibold text-[var(--muted)] shrink-0">
          {project.year}
        </span>
      </div>
    </motion.article>
  );
};

export const BentoShowcase: React.FC = () => {
  const { projects, prefersReducedMotion } = usePortfolio();
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Continuous multi-plane scroll parallax across the 3 bento columns!
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const col0 = useSpring(useTransform(scrollYProgress, [0, 1], [54, -54]), { stiffness: 150, damping: 28 });
  const col1 = useSpring(useTransform(scrollYProgress, [0, 1], [-28, 44]), { stiffness: 150, damping: 28 });
  const col2 = useSpring(useTransform(scrollYProgress, [0, 1], [72, -68]), { stiffness: 150, damping: 28 });
  const colOffsets = [col0, col1, col2];

  const realImgs = projects.map((p) => p.imageUrl).filter(Boolean) as string[];
  const visible = showAll ? projects : projects.slice(0, 6);
  const remaining = Math.max(0, projects.length - 6);

  return (
    <section id="jr-work" className="py-24 sm:py-36 overflow-hidden">
      <div className="wrap !max-w-[1240px]">
        {/* Dramatic Masked Heading Reveal */}
        <div className="relative flex flex-col items-center text-center mb-16 sm:mb-24 max-w-2xl mx-auto">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, rotate: -22, scale: 0.7 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, rotate: -12, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden sm:flex flex-col items-center absolute -top-9 left-[10%] text-[var(--ink)] pointer-events-none"
          >
            <span className="jr-note text-[20px] leading-[0.9] text-center">
              AND
              <br />
              MY FOOD
            </span>
            <svg width="32" height="36" viewBox="0 0 32 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M12 2 Q18 18 22 32" className="jr-draw-path" />
              <path d="M16 26 L22 33 L26 24" className="jr-draw-path" />
            </svg>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 40 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="jr-display !text-[clamp(2.8rem,6.6vw,5.4rem)] !leading-[0.84]"
          >
            <span className="block">
              <DecodeText text="Things That" durationMs={650} />
            </span>
            <span className="block">
              <DecodeText text="Paid the Rent." durationMs={850} delayMs={120} />
            </span>
          </motion.h2>

          <ScrollRevealText
            text="I've made enough case studies to know I don't want to read another one. So I'm using bento boxes to show you the systems I've built, at a glance. Less explaining. More showing."
            className="mt-6 text-[var(--ink)] text-[16px] sm:text-[18px] max-w-[44ch] leading-relaxed font-medium"
          />
        </div>

        {/* 3-Column Multi-Plane Parallax White Bento Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 py-6">
          {visible.map((project, idx) => {
            const sec = [
              realImgs[(idx + 1) % realImgs.length],
              realImgs[(idx + 2) % realImgs.length],
            ].filter(Boolean);
            return (
              <WhiteBentoBoard
                key={project.id}
                project={project}
                index={idx}
                secondaryImages={sec}
                colOffset={colOffsets[idx % 3]}
              />
            );
          })}
        </div>

        {remaining > 0 && (
          <div className="mt-20 flex justify-center relative z-20">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAll((s) => !s)}
              className="jr-btn w-[228px]"
            >
              {showAll ? 'Show less' : `See more (${remaining})`}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

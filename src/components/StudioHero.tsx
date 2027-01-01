import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { OWNER } from '../data/projects';
import { DecodeText, RollNumber } from './KineticText';

const COLLAB_ORGS = [
  { name: 'Google', sub: 'Ambassador 2026', logo: '/logos/google.svg', mono: 'dark-white' },
  { name: 'GDG', sub: 'Developer Group', logo: '/logos/gdg.svg', mono: 'color-dim' },
  { name: 'BPJS Kesehatan', sub: 'Healthkathon 2026', logo: '/logos/bpjs-kesehatan.svg', mono: 'color-dim' },
  { name: 'Meta', sub: 'MARTECH 2026', logo: '/logos/meta.svg', mono: 'dark-white' },
  { name: 'UGM', sub: 'JOINTS · RETIVA', logo: '/logos/ugm.svg', mono: 'color-dim' },
  { name: 'Polindra', sub: 'D-III Teknik TI', logo: '/logos/polindra.png', mono: 'color-dim' },
  { name: 'BSQ ALL-FIVE', sub: 'Sports Portal', logo: '/logos/bsq-all-five.png', mono: 'color-dim' },
  { name: 'Kost H Royani', sub: 'SEO / Web', logo: '/logos/kost-hroyani.png', mono: 'color-dim' },
];

export const TrackingEyes: React.FC<{ size?: 'lg' | 'sm' }> = ({ size = 'lg' }) => {
  const { prefersReducedMotion } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const maxOffset = size === 'lg' ? 10 : 5;
      const dist = Math.min(maxOffset, Math.hypot(dx, dy) / (size === 'lg' ? 28 : 42));
      setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, size]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const gaps = [3100, 4700, 240, 5900, 3800, 6200];
    let i = 0;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const loop = () => {
      t1 = setTimeout(() => {
        setBlink(true);
        t2 = setTimeout(() => {
          setBlink(false);
          i += 1;
          loop();
        }, 115);
      }, gaps[i % gaps.length]);
    };
    loop();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [prefersReducedMotion]);

  const eyeW = size === 'lg' ? 'w-[54px] sm:w-[66px] h-[34px] sm:h-[42px]' : 'w-[34px] h-[22px]';
  const pupilSize = size === 'lg' ? 'w-[20px] sm:w-[24px] h-[20px] sm:h-[24px]' : 'w-[12px] h-[12px]';

  return (
    <div
      ref={containerRef}
      className="inline-flex items-center justify-center gap-4 sm:gap-6 select-none"
      aria-hidden="true"
    >
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className={`${eyeW} rounded-full bg-[#F5F5F5] border-2 border-[#0A0A0A] relative overflow-hidden flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.6)] transition-transform duration-100`}
          style={{ transform: blink ? 'scaleY(0.06)' : 'scaleY(1)' }}
        >
          <div
            className={`${pupilSize} rounded-full bg-[#111111] transition-transform duration-75 ease-out flex items-start justify-end p-1`}
            style={{ transform: `translate(${pupil.x}px, ${pupil.y}px)` }}
          >
            <span className={`${size === 'lg' ? 'w-1.5 h-1.5' : 'w-1 h-1'} rounded-full bg-white`} />
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * EXACT mathematically-matched `jorgerieraflores.com` Pinned Scroll Transition Scene
 * - Smooth spring-damped `--jr-depth` (0 -> 1) across `220vh` pinned track
 * - Portrait scales `1 -> 0.62`, opacity `1 -> 0` by depth `0.74`
 * - Left display slides DOWN (`+38.5px`) & scales `1 -> 0.78`, opacity `1.12 -> 0`
 * - Right display slides UP (`-49px`) & scales `1 -> 0.70`, opacity `1.20 -> 0`
 * - Handwritten notes scale `1 -> 0.85` & fade fast (`1 -> 0` by `0.42`)
 * - CTA shifts UP (`-57px`) & scales `1 -> 0.82`
 * - Experience statement (`+2 Years`) arrives smoothly right behind (`0.52 -> 0.90`)
 */
export const StudioHero: React.FC = () => {
  const { prefersReducedMotion } = usePortfolio();
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Silky spring damping so scroll stops & reversals feel weighted like Framer
  const depth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Normalize hero exit inside first 60% of the pinned track
  const heroDepth = useTransform(depth, [0, 0.58], [0, 1]);

  // Exact formulas from jorgerieraflores.com style-6.css (art-h = 680px baseline)
  const portraitScale = useTransform(heroDepth, (d) => 1 - d * 0.38);
  const portraitOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1 - d * 1.35)));

  const leftY = useTransform(heroDepth, (d) => 680 * 0.2571 * d * 0.22);
  const leftScale = useTransform(heroDepth, (d) => 1 - d * 0.22);
  const leftOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1.12 - d * 1.7)));

  const rightY = useTransform(heroDepth, (d) => 680 * -0.2411 * d * 0.3);
  const rightScale = useTransform(heroDepth, (d) => 1 - d * 0.3);
  const rightOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1.2 - d * 1.8)));

  const notesScale = useTransform(heroDepth, (d) => 1 - d * 0.15);
  const notesOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1 - d * 2.4)));

  const ctaY = useTransform(heroDepth, (d) => 680 * -0.4692 * d * 0.18);
  const ctaScale = useTransform(heroDepth, (d) => 1 - d * 0.18);
  const ctaOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1 - d * 1.45)));

  const logoBarOpacity = useTransform(heroDepth, (d) => Math.max(0, Math.min(1, 1 - d * 2.0)));
  const heroPointer = useTransform(depth, (v) => (v > 0.56 ? 'none' : 'auto'));

  // Exact Experience arrival (`jr-depth-arrival`) starting cleanly as Hero clears
  const expOpacity = useTransform(depth, [0.48, 0.78, 1], [0, 1, 1]);
  const expScale = useTransform(depth, [0.48, 0.84], [0.84, 1]);
  const expY = useTransform(depth, [0.48, 0.84], [48, 0]);
  const expNotesOpacity = useTransform(depth, [0.68, 0.9], [0, 1]);
  const expPointer = useTransform(depth, (v) => (v > 0.5 ? 'auto' : 'none'));

  const scrollToContact = () => {
    document.getElementById('jr-contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToWork = () => {
    document.getElementById('jr-work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={trackRef}
      className="relative h-auto lg:h-[225vh]"
      aria-label="Hero and experience scroll transition"
    >
      <div className="lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden relative flex flex-col justify-center">
        {/* ================= SCENE 1: HERO (Pinned Depth Exit) ================= */}
        <motion.div
          style={prefersReducedMotion ? undefined : { pointerEvents: heroPointer }}
          className="relative lg:absolute inset-0 min-h-[100svh] lg:min-h-0 pt-[84px] pb-8 flex flex-col justify-between"
        >
          <div className="wrap !max-w-[1220px] flex-1 flex flex-col items-center justify-center py-6">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 lg:gap-10">
              {/* LEFT DISPLAY (slides DOWN & scales 0.78 on scroll) */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: leftY, scale: leftScale, opacity: leftOpacity, transformOrigin: '0% 0%' }
                }
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center lg:items-end text-center lg:text-right lg:pb-16 order-2 lg:order-1 will-change-transform"
              >
                <motion.span
                  style={prefersReducedMotion ? undefined : { scale: notesScale, opacity: notesOpacity }}
                  className="jr-note text-[22px] sm:text-[25px] text-[var(--muted)] -rotate-3 mb-2 hidden sm:inline-block"
                >
                  47 public repos on GitHub ↓
                </motion.span>
                <h1
                  id="jr-hero-h1"
                  className="jr-display text-[var(--ink)] !text-[clamp(2.9rem,5.4vw,4.9rem)] !leading-[0.84]"
                >
                  <span className="block">Backend</span>
                  <span className="block">Oompa</span>
                  <span className="block">Loompa</span>
                </h1>
                <p className="mt-4 text-[13.5px] text-[var(--muted)] max-w-[26ch]">
                  {OWNER.bioQuote}
                </p>
              </motion.div>

              {/* CENTER PORTRAIT (scales 1 -> 0.62 & fades on scroll) */}
              <div className="flex flex-col items-center order-1 lg:order-2">
              <motion.span
                style={prefersReducedMotion ? undefined : { scale: notesScale, opacity: notesOpacity }}
                className="jr-note text-[22px] text-[var(--ink)] -rotate-2 mb-2 pointer-events-none"
              >
                hover for color ↓
              </motion.span>

                <motion.div
                  style={prefersReducedMotion ? undefined : { scale: portraitScale, opacity: portraitOpacity }}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative w-[250px] sm:w-[300px] lg:w-[340px] aspect-[4/5] rounded-[28px] overflow-hidden flex items-end justify-center will-change-transform"
                >
                  <div
                    className="w-full h-full rounded-[28px] relative overflow-hidden flex items-end justify-center"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 70% at 50% 35%, #2C2C2C 0%, #191919 60%, #121212 100%)',
                      boxShadow:
                        '0 28px 80px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.1)',
                    }}
                  >
                    <img
                      src="/faiz-portrait.png"
                      alt="Faiz Jihad Al Baihaqi"
                      className="w-[96%] h-[96%] object-contain object-bottom grayscale contrast-[1.12] brightness-[1.03] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                    />
                    {/* Soft bottom obsidian fade matching jorgerieraflores.com portrait blend */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent"
                    />
                  </div>
                </motion.div>

                {/* CTA (shifts UP & scales 0.82 on scroll) */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: ctaY, scale: ctaScale, opacity: ctaOpacity }}
                  className="mt-5 flex flex-wrap items-center justify-center gap-2.5 will-change-transform"
                >
                  <button type="button" onClick={scrollToContact} className="jr-btn w-[176px]">
                    Work with me
                  </button>
                  <button type="button" onClick={scrollToWork} className="jr-btn-ghost">
                    See projects
                  </button>
                </motion.div>
              </div>

              {/* RIGHT DISPLAY (slides UP & scales 0.70 on scroll) */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: rightY, scale: rightScale, opacity: rightOpacity, transformOrigin: '0% 0%' }
                }
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left lg:pt-16 order-3 will-change-transform"
              >
                <div className="jr-display text-[var(--ink)] !text-[clamp(2.9rem,5.4vw,4.9rem)] !leading-[0.84]">
                  <span className="block">Annoyingly</span>
                  <span className="block">Effective</span>
                </div>
                <p className="mt-4 text-[13.5px] text-[var(--muted)] max-w-[26ch]">
                  Google Student Ambassador 2026 &amp; Backend Developer Intern at IT Solution Yogyakarta.
                </p>
                <motion.span
                  style={prefersReducedMotion ? undefined : { scale: notesScale, opacity: notesOpacity }}
                  className="jr-note text-[22px] text-[var(--muted)] rotate-3 mt-2 hidden sm:inline-block"
                >
                  FastAPI · Laravel · Flutter · AI
                </motion.span>
              </motion.div>
            </div>
          </div>

          {/* Partner / Company Logo Strip (fades out cleanly as depth increases) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { opacity: logoBarOpacity }}
            className="wrap !max-w-[1220px] pt-5 border-t border-[var(--line)]"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)] shrink-0">
                Worked &amp; Built With
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-5 gap-y-3.5 w-full md:w-auto flex-1 md:max-w-[960px]">
                {COLLAB_ORGS.map((org) => (
                  <div
                    key={org.name}
                    className="group flex flex-col items-center text-center opacity-70 hover:opacity-100 transition-all duration-200 cursor-default"
                    title={`${org.name} — ${org.sub}`}
                  >
                    <img
                      src={org.logo}
                      alt={org.name}
                      loading="lazy"
                      className={`h-6 w-auto max-w-[78px] object-contain transition-all duration-300 ${
                        org.mono === 'dark-white'
                          ? 'opacity-90 group-hover:opacity-100'
                          : 'grayscale contrast-125 group-hover:grayscale-0'
                      }`}
                    />
                    <span className="text-[9.5px] font-semibold text-[var(--muted)] mt-1 whitespace-nowrap">
                      {org.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ================= SCENE 2: EXPERIENCE ARRIVAL (Pinned Depth Zoom-In!) ================= */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { opacity: expOpacity, scale: expScale, y: expY, pointerEvents: expPointer }
          }
          className="relative lg:absolute inset-0 py-24 lg:py-0 flex items-center justify-center px-[var(--gutter)] will-change-transform"
        >
          <div className="relative w-full max-w-[1140px] text-center flex flex-col items-center justify-center">
            <motion.span
              style={prefersReducedMotion ? undefined : { opacity: expNotesOpacity }}
              className="hidden lg:block jr-note text-[26px] text-[var(--muted)] absolute -top-12 left-[14%] -rotate-6"
            >
              check the git log →
            </motion.span>
            <motion.span
              style={prefersReducedMotion ? undefined : { opacity: expNotesOpacity }}
              className="hidden lg:block jr-note text-[26px] text-[var(--muted)] absolute -top-10 right-[12%] rotate-6"
            >
              ← mostly shipped at 2 AM
            </motion.span>

            <h2 className="jr-display text-[var(--ink)] !text-[clamp(2.8rem,6.5vw,5.4rem)] !leading-[0.82] max-w-[10.5em] mx-auto">
              <span className="block">+2 Years of</span>
              <span className="block">Solving Problems</span>
              <span className="block">I Didn&apos;t Create.</span>
            </h2>

            <p className="mt-6 text-[var(--muted)] text-sm sm:text-base max-w-[52ch]">
              From <strong className="text-[var(--ink)]">IT Solution Yogyakarta</strong> &amp;{' '}
              <strong className="text-[var(--ink)]">Google Student Ambassador 2026</strong> to{' '}
              <strong className="text-[var(--ink)]">BPJS</strong>,{' '}
              <strong className="text-[var(--ink)]">UGM</strong>,{' '}
              <strong className="text-[var(--ink)]">KMIPN VIII</strong> &amp;{' '}
              <strong className="text-[var(--ink)]">Sinarmas × Meta</strong>.
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl">
              <div className="jr-bento-tile p-5 text-left">
                <div className="jr-display !text-3xl sm:!text-4xl text-[var(--ink)]">
                  <RollNumber value={47} suffix="+" durationMs={1100} />
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--muted)] mt-1.5">
                  <DecodeText text="Public GitHub Repos" durationMs={700} />
                </div>
              </div>
              <div className="jr-bento-tile p-5 text-left">
                <div className="jr-display !text-3xl sm:!text-4xl text-[var(--ink)]">
                  <RollNumber value={3.86} decimals={2} durationMs={1200} />
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--muted)] mt-1.5">
                  <DecodeText text="IPK · Polindra" durationMs={700} />
                </div>
              </div>
              <div className="jr-bento-tile p-5 text-left">
                <div className="jr-display !text-3xl sm:!text-4xl text-[var(--ink)]">
                  <RollNumber value={18} suffix="+" durationMs={1000} />
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--muted)] mt-1.5">
                  <DecodeText text="Featured Systems" durationMs={700} />
                </div>
              </div>
              <div className="jr-bento-tile p-5 text-left">
                <div className="jr-display !text-3xl sm:!text-4xl text-[var(--ink)]">
                  <RollNumber value={2026} durationMs={1300} />
                </div>
                <div className="text-[11px] sm:text-xs text-[var(--muted)] mt-1.5">
                  <DecodeText text="Google Ambassador" durationMs={700} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

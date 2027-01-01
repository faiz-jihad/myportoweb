import React, { useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

// Exact easing curves from sergioaoun.com
export const EASE_REVEAL = [0.2, 0.7, 0.2, 1] as const;
export const EASE_WIPE = [0.77, 0, 0.18, 1] as const;

/**
 * Razor-thin reading progress hairline along top edge (matching `.progress`)
 */
export const ReadingProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const { prefersReducedMotion } = usePortfolio();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-[var(--spine)] right-0 h-[3px] z-[70] origin-left pointer-events-none"
      style={{ scaleX, background: 'var(--signal)' }}
    />
  );
};

/**
 * Crisp paperback chapter eyebrow divider
 */
export const ChapterRule: React.FC<{
  chapter: string;
  label: string;
  className?: string;
}> = ({ chapter, label, className = '' }) => (
  <div
    className={`flex items-center gap-3 font-ui text-[11px] font-bold uppercase tracking-[0.2em] opacity-75 mb-5 ${className}`}
  >
    <span className="shrink-0">{chapter}</span>
    <span className="h-[1px] flex-1 bg-current opacity-35" aria-hidden="true" />
    <span className="shrink-0">{label}</span>
  </div>
);

export const ArrowIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`ic shrink-0 ${className}`}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <path d="M4 12h15" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

/**
 * Exact `.ink` horizontal clip-path headline wipe from sergioaoun.com
 * Triggered when top hits ~88% of viewport (`amount: 0.15` / margin `-12%`).
 */
export const InkWipe: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const { prefersReducedMotion } = usePortfolio();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: 'inset(-0.2em 100% -0.3em -0.1em)' }}
      animate={
        inView
          ? { clipPath: 'inset(-0.2em -0.2em -0.3em -0.1em)' }
          : { clipPath: 'inset(-0.2em 100% -0.3em -0.1em)' }
      }
      transition={{ duration: 1.0, ease: EASE_WIPE, delay }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Exact `[data-rise]` vertical reveal from sergioaoun.com
 * opacity 0.001 -> 1 (0.6s), translateY 22px -> 0 (0.8s cubic-bezier(.2,.7,.2,1))
 */
export const RiseBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetX?: number;
}> = ({ children, className = '', delay = 0, offsetX = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px 8% 0px' });
  const { prefersReducedMotion } = usePortfolio();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0.001, y: offsetX ? 0 : 22, x: offsetX }}
      animate={
        inView
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0.001, y: offsetX ? 0 : 22, x: offsetX }
      }
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 0.8, ease: EASE_REVEAL, delay },
        x: { duration: 0.8, ease: EASE_REVEAL, delay },
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Redacted dossier bar reveal (`ink dd span::after` scaleX 1 -> 0 from right)
 */
export const RedactedReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const { prefersReducedMotion } = usePortfolio();

  return (
    <span
      ref={ref}
      className={`redacted-bar ${inView || prefersReducedMotion ? 'revealed' : ''} ${className}`}
    >
      {children}
    </span>
  );
};

/**
 * Page Turn Route Curtain (`clip-path: inset(0 0 0 100%) -> inset(0)`, 0.36s var(--e2))
 */
export const PageTurn: React.FC<{
  children: React.ReactNode;
  routeKey: string;
}> = ({ children, routeKey }) => {
  const { prefersReducedMotion } = usePortfolio();

  if (prefersReducedMotion) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ clipPath: 'inset(0 0 0 100%)' }}
      animate={{ clipPath: 'inset(0 0 0 0%)' }}
      transition={{ duration: 0.36, ease: EASE_WIPE }}
    >
      {children}
    </motion.div>
  );
};

/**
 * Curtain fallback for Day/Night Lamp Switch (when native View Transitions unavailable)
 */
export const LampCurtain: React.FC = () => {
  const { isFlipping, shift } = usePortfolio();
  if (!isFlipping) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none"
      style={{ background: shift === 'night' ? '#143A2C' : '#8A1412' }}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: ['inset(0 0 100% 0)', 'inset(0 0 0% 0)', 'inset(100% 0 0% 0)'] }}
      transition={{ duration: 0.75, ease: EASE_WIPE, times: [0, 0.5, 1] }}
    />
  );
};


import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

const SPLASH_KEY = 'fa-welcome-splash-seen';

/**
 * Minimal full-screen handwriting splash overlay.
 * Draws a single cursive "Welcome" signature stroke-by-stroke using inline SVG paths,
 * holds briefly, then slides up to unveil the site. Zero clutter, theme-aware,
 * plays once per session, click/Esc to skip, and respects prefers-reduced-motion.
 */
export const WelcomeSplash: React.FC = () => {
  const { prefersReducedMotion, route } = usePortfolio();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.hash.replace(/^#\/?/, '') === 'admin') return false;
    try {
      return sessionStorage.getItem(SPLASH_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SPLASH_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion || route === 'admin') {
      dismiss();
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);

    // ~1.55s ink draw + ~0.35s hold before smooth exit
    const timer = window.setTimeout(() => dismiss(), 1900);

    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [visible, prefersReducedMotion, route]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-splash"
          onClick={dismiss}
          role="dialog"
          aria-label="Welcome"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.6, ease: [0.77, 0, 0.18, 1] },
          }}
          className="fixed inset-0 z-[120] bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center cursor-pointer select-none px-6"
        >
          <svg
            viewBox="0 0 640 160"
            className="w-full max-w-[440px] sm:max-w-[520px] h-auto overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Hand-crafted continuous cursive "Welcome" path */}
            <motion.path
              d="M42 54 C48 92, 58 122, 69 122 C82 122, 92 66, 102 66 C112 66, 118 122, 134 122 C152 122, 168 62, 178 46 C174 74, 178 106, 198 106 C214 106, 228 94, 224 80 C220 68, 200 72, 196 90 C192 108, 206 118, 228 112 C248 106, 264 62, 274 36 C264 68, 258 114, 274 114 C288 114, 298 100, 308 86 C318 72, 336 70, 344 78 C332 70, 314 78, 312 96 C310 112, 326 118, 346 108 C358 102, 368 88, 376 78 C368 92, 368 114, 386 114 C404 114, 412 96, 404 80 C396 68, 376 74, 376 92 C376 110, 396 116, 416 104 C426 98, 434 86, 438 76 C436 90, 434 112, 434 112 C440 94, 452 76, 464 76 C474 76, 474 96, 470 112 C476 94, 488 76, 500 76 C512 76, 510 100, 518 110 C526 118, 544 108, 558 92 C568 80, 560 68, 546 74 C534 80, 534 104, 552 112 C568 118, 588 108, 604 92"
              stroke="currentColor"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.9 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: 1.5, ease: [0.42, 0, 0.58, 1] },
                opacity: { duration: 0.2 },
              }}
            />
          </svg>
          <span className="sr-only">Click or press Escape to skip</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

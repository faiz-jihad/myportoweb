import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

const GREETINGS = [
  { word: 'Hello.', lang: 'en' },
  { word: 'Halo.', lang: 'id' },
  { word: 'Welcome.', lang: 'en' },
];

const SPLASH_KEY = 'fa-welcome-splash-seen';

/**
 * Apple-inspired minimalist welcome flash intro.
 * Plays briefly on fresh entry, respects prefers-reduced-motion,
 * skips on #/admin, and lets users tap/click anywhere to dismiss immediately.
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
  const [step, setStep] = useState(0);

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

    const t1 = window.setTimeout(() => setStep(1), 520);
    const t2 = window.setTimeout(() => setStep(2), 1040);
    const t3 = window.setTimeout(() => dismiss(), 1750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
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
          aria-label="Welcome intro"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.77, 0, 0.18, 1] },
          }}
          className="fixed inset-0 z-[120] bg-[#0B0B0C] text-white flex flex-col items-center justify-center cursor-pointer select-none px-6"
        >
          <div className="h-[100px] sm:h-[130px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={GREETINGS[step].word}
                lang={GREETINGS[step].lang}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic text-[clamp(3.2rem,10vw,6.8rem)] leading-none tracking-[-0.03em] text-white"
              >
                {GREETINGS[step].word}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-8 inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/60"
          >
            <img
              src="/fa-logo.png"
              alt="FA"
              className="h-4 w-auto rounded-[2px] object-contain"
            />
            <span>Faiz Al Baihaqi</span>
          </motion.div>

          <span className="sr-only">Click anywhere to skip welcome animation</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


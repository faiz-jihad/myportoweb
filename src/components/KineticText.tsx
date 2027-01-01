import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

/**
 * Scroll-triggered text scramble / decode reveal.
 * Resolves left-to-right cleanly into `text` without layout shift.
 */
export const DecodeText: React.FC<{
  text: string;
  className?: string;
  durationMs?: number;
  delayMs?: number;
}> = ({ text, className = '', durationMs = 750, delayMs = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const { prefersReducedMotion } = usePortfolio();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(text);
      return;
    }

    let rafId = 0;
    let timeoutId = 0;
    let start = 0;

    timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const progress = Math.min(1, (now - start) / durationMs);
        const resolvedCount = Math.floor(progress * text.length);

        let next = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '.' || ch === '&' || ch === '·' || i < resolvedCount) {
            next += ch;
          } else {
            next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }
        }
        setDisplay(next);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [inView, text, durationMs, delayMs, prefersReducedMotion]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
};

/**
 * Scroll-triggered rolling / odometer number counter.
 * Supports integer and decimal values plus prefix/suffix (e.g. "+", "3.86", "47").
 */
export const RollNumber: React.FC<{
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const { prefersReducedMotion } = usePortfolio();
  const [current, setCurrent] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setCurrent(value);
      return;
    }

    let rafId = 0;
    let start = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / durationMs);
      // Cubic ease-out for crisp deceleration like a mechanical counter
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(value * eased);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCurrent(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, durationMs, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const ScrubWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-[opacity]">
      {word}
    </motion.span>
  );
};

/**
 * Apple / editorial scroll-linked word-by-word opacity scrub.
 * Words illuminate progressively from muted (0.16) to full ink (1.0) as the user scrolls.
 */
export const ScrollRevealText: React.FC<{
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'h3' | 'div';
}> = ({ text, className = '', as = 'p' }) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = usePortfolio();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.42'],
  });

  const words = text.split(/\s+/).filter(Boolean);
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.25 / words.length);
        return (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </Tag>
  );
};


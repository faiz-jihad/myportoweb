import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePortfolio } from '../context/PortfolioContext';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  duration?: number;
  className?: string;
  itemClassName?: string;
  separator?: string;
}

/**
 * Seamless infinite horizontal GSAP marquee — zero jump, consistent velocity,
 * GPU-accelerated translateX loop, respects prefers-reduced-motion.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  items,
  direction = 'left',
  duration = 28,
  className = '',
  itemClassName = '',
  separator = '·',
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = usePortfolio();

  useEffect(() => {
    if (prefersReducedMotion || !trackRef.current) return;
    const el = trackRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { xPercent: direction === 'left' ? 0 : -50 },
        {
          xPercent: direction === 'left' ? -50 : 0,
          duration,
          ease: 'none',
          repeat: -1,
        },
      );
    }, trackRef);

    return () => ctx.revert();
  }, [direction, duration, prefersReducedMotion]);

  const group = (keyPrefix: string) => (
    <div className="flex items-center shrink-0">
      {items.map((text, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className={`inline-flex items-center shrink-0 ${itemClassName}`}
        >
          <span>{text}</span>
          <span className="mx-6 opacity-40 select-none" aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden w-full select-none ${className}`}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {group('a')}
        {group('b')}
        {group('c')}
        {group('d')}
      </div>
    </div>
  );
};


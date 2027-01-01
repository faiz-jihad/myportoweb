import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import paymentSuccessData from '../assets/payment-successful.json';

interface SuccessLottieProps {
  size?: number;
  loop?: boolean;
  className?: string;
}

/**
 * Renders the local payment-successful.lottie animation (extracted JSON)
 * with zero external network requests and prefers-reduced-motion support.
 */
export const SuccessLottie: React.FC<SuccessLottieProps> = ({
  size = 112,
  loop = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: reduceMotion ? false : loop,
      autoplay: !reduceMotion,
      animationData: paymentSuccessData,
    });

    if (reduceMotion) {
      anim.goToAndStop(Math.max(0, anim.totalFrames - 1), true);
    }

    return () => {
      anim.destroy();
    };
  }, [loop]);

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size }}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
};

/**
 * Plays a crisp, pleasant rising chime via the Web Audio API (no MP3 needed).
 * Fails silently if the browser blocks audio or Web Audio is unavailable.
 */
export function playSuccessChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [
      { freq: 587.33, start: 0, dur: 0.24, gain: 0.12 }, // D5
      { freq: 880.0, start: 0.11, dur: 0.42, gain: 0.14 }, // A5
      { freq: 1174.66, start: 0.21, dur: 0.55, gain: 0.08 }, // D6 harmonic shimmer
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1200);
  } catch {
    // Ignore audio errors cleanly
  }
}


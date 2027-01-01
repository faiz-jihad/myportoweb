import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Instagram, Moon, Sun, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { OWNER } from '../data/projects';

const ROBBERS_YT_ID = 'Iyy3YOpxL2k';
const LOCAL_AUDIO_SRC = '/audio/robbers.mp3';

/**
 * Persistent Header matching jorgerieraflores.com:
 * - Left: wordmark ("Faiz Jihad")
 * - Right: Sound toggle (plays "Robbers" by The 1975)
 *   1. Auto-attempts local offline audio (/audio/robbers.mp3) first on mount.
 *   2. If browser blocks unmuted autoplay, starts on the user's very first interaction.
 *   3. Falls back to official YouTube-nocookie embed when online and no local MP3 is present.
 */
export const StudioHeader: React.FC = () => {
  const { route, navigate, shift, toggleShift } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [useFallbackYt, setUseFallbackYt] = useState(false);
  const [isPlayingLocal, setIsPlayingLocal] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Attempt autoplay immediately for local offline audio, and unlock on first gesture if blocked
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || useFallbackYt) return;

    if (!soundOn) {
      audio.pause();
      setIsPlayingLocal(false);
      return;
    }

    const tryPlay = () => {
      if (userPausedRef.current) return;
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsPlayingLocal(true);
            setAutoplayBlocked(false);
          })
          .catch(() => {
            setIsPlayingLocal(false);
            setAutoplayBlocked(true);
          });
      }
    };

    tryPlay();

    const unlockOnGesture = () => {
      if (!userPausedRef.current && soundOn && audio.paused) {
        tryPlay();
      }
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [soundOn, useFallbackYt]);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      userPausedRef.current = !next;
      if (!next) {
        audioRef.current?.pause();
        setIsPlayingLocal(false);
      }
      return next;
    });
  };

  return (
    <>
      {/* Hidden offline-first HTML5 audio element */}
      {!useFallbackYt && (
        <audio
          ref={audioRef}
          src={LOCAL_AUDIO_SRC}
          autoPlay
          loop
          preload="auto"
          playsInline
          onPlay={() => {
            setIsPlayingLocal(true);
            setAutoplayBlocked(false);
          }}
          onPause={() => setIsPlayingLocal(false)}
          onError={() => {
            // No local /audio/robbers.mp3 found — fall back to YouTube embed
            setUseFallbackYt(true);
            setIsPlayingLocal(false);
          }}
        />
      )}

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="wrap h-[68px] flex items-center justify-between gap-4">
          {/* Left Brand Mark + Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-[var(--ink)] font-bold text-[14px] sm:text-[15px] tracking-[-0.02em] cursor-pointer hover:opacity-75 transition-opacity min-w-0"
          >
            <img
              src="/fa-logo.png"
              alt="FA Logo"
              className="h-6 w-auto rounded-[4px] object-contain shrink-0"
            />
            <span className="truncate">Faiz Al Baihaqi</span>
          </button>

          {/* Right Minimal Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('work')}
              className={`inline-block bg-transparent border-0 px-2 py-1 text-[12.5px] sm:text-[13px] cursor-pointer transition-opacity whitespace-nowrap ${
                route === 'work' || route === 'case'
                  ? 'text-[var(--ink)] font-bold'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Work
            </button>

            {/* Animated Sound Equalizer Toggle — plays The 1975 "Robbers" */}
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Stop Robbers by The 1975' : 'Play Robbers by The 1975'}
              title={soundOn ? 'Stop: Robbers — The 1975' : 'Play: Robbers — The 1975'}
              className={`w-9 h-9 rounded-full bg-transparent border text-[var(--ink)] grid place-items-center cursor-pointer transition-colors ${
                soundOn
                  ? 'border-[var(--ink)] bg-[var(--surface-2)]'
                  : 'border-[var(--line)] hover:border-[var(--line-2)]'
              }`}
            >
              <span className="inline-flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                <span
                  className="w-[2px] bg-current rounded-full transition-all duration-200"
                  style={{
                    height: soundOn ? '12px' : '4px',
                    animation: soundOn ? 'jr-eq 0.7s ease-in-out infinite alternate' : 'none',
                  }}
                />
                <span
                  className="w-[2px] bg-current rounded-full transition-all duration-200"
                  style={{
                    height: soundOn ? '7px' : '4px',
                    animation: soundOn ? 'jr-eq 0.55s ease-in-out 0.15s infinite alternate' : 'none',
                  }}
                />
                <span
                  className="w-[2px] bg-current rounded-full transition-all duration-200"
                  style={{
                    height: soundOn ? '14px' : '4px',
                    animation: soundOn ? 'jr-eq 0.65s ease-in-out 0.3s infinite alternate' : 'none',
                  }}
                />
              </span>
            </button>

            <a
              href={OWNER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Faiz Jihad on Instagram (opens in a new tab)"
              className="w-9 h-9 rounded-full bg-transparent border border-[var(--line)] hover:border-[var(--line-2)] text-[var(--ink)] grid place-items-center transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={toggleShift}
              aria-label={`Switch to ${shift === 'day' ? 'dark' : 'light'} studio`}
              className="w-9 h-9 rounded-full bg-transparent border border-[var(--line)] hover:border-[var(--line-2)] text-[var(--ink)] grid place-items-center cursor-pointer transition-colors"
            >
              {shift === 'day' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Discreet Floating Mini-Player for "Robbers — The 1975" */}
      {soundOn && (
        <aside
          aria-label="Now playing: Robbers by The 1975"
          className="fixed bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 sm:w-[268px] z-[75] rounded-[14px] bg-[#161616]/95 backdrop-blur-md border border-white/15 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)] text-white"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                {isPlayingLocal
                  ? 'Playing Offline'
                  : autoplayBlocked && !useFallbackYt
                    ? 'Tap anywhere to play'
                    : useFallbackYt && !isOnline
                      ? 'Offline Audio Missing'
                      : 'Now Playing'}
              </div>
              <div className="text-[13px] font-bold truncate">Robbers — The 1975</div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <a
                href={`https://www.youtube.com/watch?v=${ROBBERS_YT_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Open on YouTube"
                aria-label="Open Robbers on YouTube"
                className="w-7 h-7 rounded-full border border-white/15 text-white/80 hover:text-white grid place-items-center"
              >
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={toggleSound}
                aria-label="Close music player"
                className="w-7 h-7 rounded-full border border-white/15 bg-transparent text-white/80 hover:text-white grid place-items-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {useFallbackYt && isOnline && (
            <div className="mt-2 rounded-[8px] overflow-hidden bg-black aspect-video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ROBBERS_YT_ID}?autoplay=1&loop=1&playlist=${ROBBERS_YT_ID}&playsinline=1&rel=0`}
                title="The 1975 - Robbers (Official Video)"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full border-0"
              />
            </div>
          )}

          {useFallbackYt && !isOnline && (
            <p className="mt-2 text-[11px] leading-relaxed text-white/60">
              Simpan file MP3 di <code className="text-white/90">public/audio/robbers.mp3</code> agar
              lagu berjalan 100% offline.
            </p>
          )}
        </aside>
      )}
    </>
  );
};

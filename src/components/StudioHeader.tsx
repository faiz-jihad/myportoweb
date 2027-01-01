import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Menu, Moon, Sun, X } from 'lucide-react';
import { usePortfolio, type LangCode } from '../context/PortfolioContext';
import { OWNER } from '../data/projects';

const ROBBERS_YT_ID = 'Iyy3YOpxL2k';
const LOCAL_AUDIO_SRC = '/audio/robbers.mp3';

/* Crisp inline SVG flags (renders identically on Windows/macOS/Linux/iOS/Android) */
const FlagID: React.FC<{ className?: string }> = ({ className = 'w-5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 16"
    className={`${className} rounded-[2px] shrink-0 ring-1 ring-black/15`}
    aria-hidden="true"
  >
    <rect width="24" height="8" fill="#CE1126" />
    <rect y="8" width="24" height="8" fill="#FFFFFF" />
  </svg>
);

const FlagEN: React.FC<{ className?: string }> = ({ className = 'w-5 h-3.5' }) => (
  <svg
    viewBox="0 0 24 16"
    className={`${className} rounded-[2px] shrink-0 ring-1 ring-black/15`}
    aria-hidden="true"
  >
    <rect width="24" height="16" fill="#012169" />
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.6" />
    <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5.2" />
    <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="3" />
  </svg>
);

const NAV_COPY: Record<
  LangCode,
  {
    menu: string;
    close: string;
    items: { label: string; kind: 'section' | 'route'; target: string }[];
  }
> = {
  en: {
    menu: 'Menu',
    close: 'Close',
    items: [
      { label: 'About', kind: 'section', target: 'jr-about' },
      { label: 'Projects', kind: 'route', target: 'work' },
      { label: 'Services', kind: 'section', target: 'jr-services' },
      { label: 'Tech Stack', kind: 'section', target: 'jr-stack' },
      { label: 'Certificates', kind: 'section', target: 'jr-certificates' },
      { label: 'Start Project', kind: 'route', target: 'prd' },
      { label: 'Contact', kind: 'section', target: 'jr-contact' },
    ],
  },
  id: {
    menu: 'Menu',
    close: 'Tutup',
    items: [
      { label: 'Tentang', kind: 'section', target: 'jr-about' },
      { label: 'Proyek', kind: 'route', target: 'work' },
      { label: 'Layanan', kind: 'section', target: 'jr-services' },
      { label: 'Teknologi', kind: 'section', target: 'jr-stack' },
      { label: 'Sertifikat', kind: 'section', target: 'jr-certificates' },
      { label: 'Buat Proyek', kind: 'route', target: 'prd' },
      { label: 'Kontak', kind: 'section', target: 'jr-contact' },
    ],
  },
};

export const StudioHeader: React.FC = () => {
  const { route, navigate, shift, toggleShift, lang, setLang, prefersReducedMotion } =
    usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [useFallbackYt, setUseFallbackYt] = useState(false);
  const [isPlayingLocal, setIsPlayingLocal] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  const copy = NAV_COPY[lang];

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

  // Close floating menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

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

  const handleNavClick = (item: { kind: 'section' | 'route'; target: string }) => {
    setMenuOpen(false);
    if (item.kind === 'route') {
      navigate(item.target as 'work' | 'prd');
      return;
    }
    const scrollToTarget = () => {
      const el = document.getElementById(item.target);
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };
    if (route !== 'home') {
      navigate('home');
      window.setTimeout(scrollToTarget, 140);
    } else {
      scrollToTarget();
    }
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
            setUseFallbackYt(true);
            setIsPlayingLocal(false);
          }}
        />
      )}

      {/* Minimal Top Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="wrap h-[68px] flex items-center justify-between gap-3">
          {/* Left Brand Mark + Wordmark */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              navigate('home');
            }}
            className="inline-flex items-center gap-2 bg-transparent border-0 p-0 text-[var(--ink)] font-bold text-[14px] sm:text-[15px] tracking-[-0.02em] cursor-pointer hover:opacity-75 transition-opacity min-w-0"
          >
            <img
              src="/fa-logo.png"
              alt="FA Logo"
              className="h-6 w-auto rounded-[4px] object-contain shrink-0"
            />
            <span className="truncate">Faiz Al Baihaqi</span>
          </button>

          {/* Right Compact Controls + Kreativy Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact Flag Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:inline-flex items-center h-9 p-0.5 rounded-full border border-[var(--line)] bg-[var(--surface)]/70"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                title="Bahasa Indonesia"
                className={`inline-flex items-center gap-1.5 h-full px-2.5 rounded-full border-0 text-[11px] font-bold cursor-pointer transition-colors ${
                  lang === 'id'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <FlagID className="w-4 h-[11px]" />
                <span>ID</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                title="English"
                className={`inline-flex items-center gap-1.5 h-full px-2.5 rounded-full border-0 text-[11px] font-bold cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'bg-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <FlagEN className="w-4 h-[11px]" />
                <span>EN</span>
              </button>
            </div>

            {/* Animated Sound Equalizer Toggle */}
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

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleShift}
              aria-label={`Switch to ${shift === 'day' ? 'dark' : 'light'} studio`}
              className="w-9 h-9 rounded-full bg-transparent border border-[var(--line)] hover:border-[var(--line-2)] text-[var(--ink)] grid place-items-center cursor-pointer transition-colors"
            >
              {shift === 'day' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>

            {/* Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="floating-studio-menu"
              className="inline-flex items-center gap-2 h-9 px-3.5 sm:px-4 rounded-full bg-[var(--ink)] text-[var(--bg)] border-0 text-[12.5px] font-semibold cursor-pointer transition-opacity hover:opacity-85 whitespace-nowrap"
            >
              <span>{copy.menu}</span>
              <Menu className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Kreativy-Style Floating Rounded Dark Menu Card */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Click-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[85] bg-black/25 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.nav
              id="floating-studio-menu"
              aria-label="Primary navigation"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -16, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, scale: 0.97 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[90] w-[calc(100vw-24px)] max-w-[390px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[26px] bg-[#08080A] text-[#F5F5F7] border border-white/10 shadow-[0_32px_90px_rgba(0,0,0,0.6)] p-6 sm:p-8 flex flex-col justify-between min-h-[min(520px,calc(100dvh-24px))]"
            >
              {/* Top Row: Menu + Close (X) */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[13px] font-medium text-white/75 tracking-tight">
                  {copy.menu}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2.5 bg-transparent border-0 p-0 text-white/85 hover:text-white cursor-pointer transition-colors group"
                >
                  <span className="text-[12.5px] font-medium">{copy.close}</span>
                  <span className="w-10 h-10 rounded-full border border-white/25 group-hover:border-white/60 grid place-items-center transition-colors">
                    <X className="w-4 h-4" />
                  </span>
                </button>
              </div>

              {/* Large Vertical Navigation Links */}
              <ul className="m-0 p-0 list-none space-y-2 my-2">
                {copy.items.map((item, idx) => {
                  const isActive =
                    item.kind === 'route' && route === item.target;
                  return (
                    <motion.li
                      key={item.target}
                      initial={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.04 + idx * 0.03 }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavClick(item)}
                        className={`w-full text-left bg-transparent border-0 py-1 px-0 text-[28px] sm:text-[31px] leading-[1.2] tracking-[-0.025em] font-normal cursor-pointer transition-all hover:translate-x-1.5 ${
                          isActive
                            ? 'text-white font-medium'
                            : 'text-white/90 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Flag Language Switcher Inside Card */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex items-center gap-2 mb-6">
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    aria-pressed={lang === 'id'}
                    className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-full border text-[12px] font-semibold cursor-pointer transition-colors ${
                      lang === 'id'
                        ? 'bg-white text-[#08080A] border-white'
                        : 'bg-transparent text-white/75 border-white/20 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    <FlagID />
                    <span>Indonesia</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-full border text-[12px] font-semibold cursor-pointer transition-colors ${
                      lang === 'en'
                        ? 'bg-white text-[#08080A] border-white'
                        : 'bg-transparent text-white/75 border-white/20 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    <FlagEN />
                    <span>English</span>
                  </button>
                </div>

                {/* Footer Row: Email (Left) + Stacked Social Links (Right) */}
                <div className="flex items-end justify-between gap-4 text-[13px]">
                  <div className="min-w-0">
                    <a
                      href={`mailto:${OWNER.email}`}
                      className="text-white/85 hover:text-white underline underline-offset-4 break-all"
                    >
                      {OWNER.email}
                    </a>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <a
                      href={OWNER.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-white no-underline transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href={OWNER.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-white no-underline transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={OWNER.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-white no-underline transition-colors"
                    >
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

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

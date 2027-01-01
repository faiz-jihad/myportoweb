import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import SignalMap, { type SignalMapHandle, type SignalMapPoint } from './SignalMap/SignalMap';
import { usePortfolio } from '../context/PortfolioContext';
import { TRANSLATIONS } from '../data/translations';
import { DecodeText } from './KineticText';

const CLIENT_POINTS: SignalMapPoint[] = [
  { id: 'ind', label: 'Indramayu', lat: -6.33, lng: 108.32, value: 'Home Base · Kost H Royani, CPO Sport' },
  { id: 'crb', label: 'Cirebon', lat: -6.71, lng: 108.56, value: 'BSQ ALL-FIVE, CEXPO 26' },
  { id: 'yog', label: 'Yogyakarta', lat: -7.8, lng: 110.36, value: 'IT Solution, UGM, Panti Al-Idris' },
  { id: 'bdg', label: 'Bandung', lat: -6.91, lng: 107.61, value: 'Hackathon ITB, Forum OSIS Jabar' },
  { id: 'jkt', label: 'Jakarta', lat: -6.21, lng: 106.85, value: 'Google ID, BPJS, Sinarmas × Meta' },
  { id: 'mks', label: 'Makassar', lat: -5.15, lng: 119.43, value: 'PNUP · KMIPN VIII' },
  { id: 'lon', label: 'London', lat: 51.51, lng: -0.13, value: 'DVDs Zone UK' },
];

const CLIENT_ROUTES: [string, string][] = [
  ['ind', 'crb'],
  ['ind', 'jkt'],
  ['ind', 'bdg'],
  ['ind', 'yog'],
  ['ind', 'mks'],
  ['ind', 'lon'],
  ['jkt', 'lon'],
  ['yog', 'mks'],
  ['bdg', 'jkt'],
];

const CLIENT_CHIPS = [
  { id: 'ind', city: 'Indramayu', detail: 'Home Base · Kost H Royani · CPO Sport' },
  { id: 'crb', city: 'Cirebon', detail: 'BSQ ALL-FIVE · CEXPO 26 · Al-Hikmah' },
  { id: 'jkt', city: 'Jakarta', detail: 'Google ID · BPJS · Sinarmas × Meta' },
  { id: 'yog', city: 'Yogyakarta', detail: 'IT Solution · UGM · Panti Al-Idris' },
  { id: 'bdg', city: 'Bandung', detail: 'Hackathon ITB · Forum OSIS Jabar' },
  { id: 'mks', city: 'Makassar', detail: 'PNUP · KMIPN VIII 2026' },
  { id: 'lon', city: 'London, UK', detail: 'DVDs Zone UK' },
];

export const ClientMapSection: React.FC = () => {
  const { shift, prefersReducedMotion, lang } = usePortfolio();
  const cm = TRANSLATIONS[lang].clientMap;
  const mapRef = useRef<SignalMapHandle>(null);

  return (
    <section
      id="jr-client-map"
      className="py-20 sm:py-28 border-t border-[var(--line)] overflow-hidden"
    >
      <div className="wrap !max-w-[1180px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-serif italic text-[14px] sm:text-[15px] text-[var(--muted)] block mb-1.5">
              {cm.eyebrow}
            </span>
            <h2 className="jr-display !text-[clamp(2.5rem,5.2vw,4.6rem)] !leading-[0.86] text-[var(--ink)]">
              <DecodeText key={`cm-${lang}`} text={cm.heading} durationMs={780} />
            </h2>
          </motion.div>

          <p className="text-[14px] sm:text-[15px] text-[var(--muted)] max-w-[38ch] m-0">
            {cm.body}
          </p>
        </div>

        {/* Signal Map Canvas */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/60 p-3 sm:p-5">
          <SignalMap
            ref={mapRef}
            points={CLIENT_POINTS}
            routes={CLIENT_ROUTES}
            theme={shift === 'day' ? 'light' : 'dark'}
            accentColor="#ff5a1f"
            labels="hover"
            density={145}
            rate={1.1}
          />
        </div>

        {/* Interactive City Chips */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CLIENT_CHIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => mapRef.current?.burst(c.id)}
              className="group text-left rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 cursor-pointer transition-colors hover:border-[#ff5a1f]/70 hover:bg-[var(--surface)]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff5a1f] shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-bold text-[var(--ink)]">{c.city}</span>
              </div>
              <p className="mt-1 text-[11.5px] text-[var(--muted)] leading-snug m-0 truncate">
                {c.detail}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};


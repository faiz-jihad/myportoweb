import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { OWNER } from '../data/projects';
import { Marquee } from './Marquee';
import { TrackingEyes } from './StudioHero';
import { AddToLinkedInButton } from './AddToLinkedInButton';
import { DecodeText, ScrollRevealText } from './KineticText';

/* =====================================================================
   SECTION 04 — CLIENTS (Exact Screenshot 1 + Theme-Aware + Zero Orphan Wrap)
   ===================================================================== */
const OFFICIAL_CLIENT_LOGOS: {
  name: string;
  logo: string;
  isWhiteSvg?: boolean;
  isEmblem?: boolean;
  scaleClass?: string;
}[] = [
  { name: 'Google', logo: '/logos/google.svg', isWhiteSvg: true, scaleClass: 'h-8' },
  { name: 'Meta', logo: '/logos/meta.svg', isWhiteSvg: true, scaleClass: 'h-8' },
  { name: 'Google Developers', logo: '/logos/gdg.svg', scaleClass: 'h-8' },
  { name: 'BPJS Kesehatan', logo: '/logos/bpjs-kesehatan.svg', scaleClass: 'h-10' },
  { name: 'Universitas Gadjah Mada', logo: '/logos/ugm.svg', isEmblem: true, scaleClass: 'h-11' },
  { name: 'Politeknik Negeri Indramayu', logo: '/logos/polindra.png', isEmblem: true, scaleClass: 'h-11' },
  { name: 'Kost H Royani', logo: '/logos/kost-hroyani.png', isEmblem: true, scaleClass: 'h-11 rounded-md' },
  { name: 'BSQ ALL-FIVE', logo: '/logos/bsq-all-five.png', isEmblem: true, scaleClass: 'h-11' },
  { name: 'DVDs Zone UK', logo: '/logos/dvds-zone.svg', scaleClass: 'h-9' },
  { name: 'Campus Expo 2026', logo: '/logos/cexpo26.png', isEmblem: true, scaleClass: 'h-11' },
  { name: 'TEMAN DAFTAR', logo: '/logos/teman-daftar.png', scaleClass: 'h-8' },
  { name: 'CPO Sport Cafe', logo: '/logos/cpo-sport-logo.png', scaleClass: 'h-8' },
  { name: 'Panti Al-Idris', logo: '/logos/panti-al-idris.jpg', isEmblem: true, scaleClass: 'h-11 rounded-lg' },
  { name: 'Rakit Campus', logo: '/logos/rakit-campus.png', scaleClass: 'h-9' },
  { name: 'FastAPI', logo: '/logos/fastapi.svg', isWhiteSvg: true, scaleClass: 'h-8' },
  { name: 'Laravel', logo: '/logos/laravel.svg', isWhiteSvg: true, scaleClass: 'h-8' },
  { name: 'Flutter', logo: '/logos/flutter.svg', isWhiteSvg: true, scaleClass: 'h-8' },
];

export const ClientsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { prefersReducedMotion, shift } = usePortfolio();
  const isDay = shift === 'day';
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const row1X = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const row2X = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const splitIndex = Math.ceil(OFFICIAL_CLIENT_LOGOS.length / 2);

  const getLogoClass = (item: (typeof OFFICIAL_CLIENT_LOGOS)[number]) => {
    const base = `${item.scaleClass || 'h-8'} max-w-[96px] w-auto object-contain transition-all duration-300`;
    if (item.isWhiteSvg) {
      // Auto-inverted in Light Studio mode via index.css
      return `${base} opacity-85 hover:opacity-100`;
    }
    if (item.isEmblem) {
      // Filled badges/crests keep internal detail in monochrome print style (no solid blob)
      return `${base} grayscale contrast-110 opacity-85 hover:grayscale-0 hover:opacity-100 ${
        isDay && item.logo.endsWith('.jpg') ? 'mix-blend-multiply' : ''
      }`;
    }
    // Clean transparent wordmarks: black on light mode, white on dark mode
    return isDay
      ? `${base} brightness-0 opacity-85 hover:brightness-100 hover:opacity-100`
      : `${base} brightness-0 invert opacity-85 hover:brightness-100 hover:invert-0 hover:opacity-100`;
  };

  return (
    <section ref={ref} id="jr-clients" className="py-24 sm:py-32 overflow-hidden">
      <div className="wrap !max-w-[1220px] text-center">
        <motion.h2
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 36 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="jr-display !text-[clamp(2.8rem,6.4vw,5rem)] !leading-[0.86] mb-16 sm:mb-20"
        >
          <span className="block">
            <DecodeText text="Some of my" durationMs={620} />
          </span>
          <span className="block">
            <DecodeText text="Clients." durationMs={720} delayMs={120} />
          </span>
        </motion.h2>

        {/* Row 1 glides RIGHT on scroll */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: row1X }}
          className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-10 mb-12"
        >
          {OFFICIAL_CLIENT_LOGOS.slice(0, splitIndex).map((item, i) => (
            <motion.div
              key={item.name}
              title={item.name}
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.55, y: 30 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center shrink-0 h-12 px-1 transition-transform duration-300 hover:scale-115"
            >
              <img
                src={item.logo}
                alt={item.name}
                loading="lazy"
                className={getLogoClass(item)}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Row 2 glides LEFT on scroll */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: row2X }}
          className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-10"
        >
          {OFFICIAL_CLIENT_LOGOS.slice(splitIndex).map((item, i) => (
            <motion.div
              key={item.name}
              title={item.name}
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.55, y: 30 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center shrink-0 h-12 px-1 transition-transform duration-300 hover:scale-115"
            >
              <img
                src={item.logo}
                alt={item.name}
                loading="lazy"
                className={getLogoClass(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* =====================================================================
   SECTION 05 — SERVICES (Exact Screenshot 2 + Counter-Slide & Line Draw!)
   ===================================================================== */
const SERVICES_LIST = [
  { title: 'BACKEND & API ARCHITECTURE', quip: 'When "just make an endpoint" turns into scale.' },
  { title: 'AI WORKFLOWS & RAG', quip: 'When repetitive work starts stealing engineering time.' },
  { title: 'FULL-STACK WEB SYSTEMS', quip: 'When templates stop fooling real users.' },
  { title: 'GRAPHIC SYSTEMS & BRANDING', quip: 'When "we need a logo" turns into an identity crisis.' },
  { title: 'MOBILE & REALTIME APPS', quip: 'When everything needs to sync before you blink.' },
  { title: 'DOCKER & CLOUD DEPLOYMENT', quip: 'When "it works on my laptop" stops being funny.' },
];

export const ServicesSection: React.FC = () => {
  const { prefersReducedMotion } = usePortfolio();

  return (
    <section id="jr-services" className="py-24 sm:py-32 overflow-hidden">
      <div className="wrap !max-w-[1140px]">
        <div className="relative text-center flex flex-col items-center mb-16 sm:mb-20">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: -16, rotate: -10 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, rotate: -4 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden sm:flex flex-col items-end absolute -top-11 right-[20%] text-[var(--ink-2)] pointer-events-none"
          >
            <span className="jr-note text-[18px] uppercase leading-[0.95] text-center">
              ONLY IF YOU REALLY
              <br />
              WANT TO KNOW
            </span>
            <svg width="42" height="44" viewBox="0 0 42 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M26 2 Q34 22 6 38" className="jr-draw-path" />
              <path d="M12 30 L5 38 L15 40" className="jr-draw-path" />
            </svg>
          </motion.div>

          <motion.h2
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 36 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="jr-display !text-[clamp(2.6rem,6vw,5.2rem)] !leading-[0.86]"
          >
            <span className="block">Things I Keep</span>
            <span className="block">Getting Hired For.</span>
          </motion.h2>
        </div>

        {/* Counter-Sliding Rows with Animated Hairline Border Draw */}
        <div>
          {SERVICES_LIST.map((srv, idx) => (
            <div key={srv.title} className="relative overflow-hidden">
              <article className="group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8 cursor-default transition-all duration-300 hover:px-2">
                <motion.h3
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: -46 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="jr-display !text-[clamp(1.35rem,2.4vw,2rem)] !leading-none text-[var(--ink)] group-hover:translate-x-1.5 transition-transform duration-300"
                >
                  {srv.title}
                </motion.h3>
                <motion.p
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 46 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.05 + 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[14px] sm:text-[17px] text-[var(--ink-2)] sm:text-right m-0 font-normal"
                >
                  {srv.quip}
                </motion.p>
              </article>
              {/* Animated Left-to-Right Divider Rule */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.85, delay: idx * 0.05, ease: [0.77, 0, 0.18, 1] }}
                className="h-[1px] w-full bg-[var(--line-2)] origin-left"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* =====================================================================
   SECTION 06 — ABOUT ("Who am I?") with Parallax Tilted Card
   ===================================================================== */
export const AboutSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = usePortfolio();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [54, -44]);
  const cardRot = useTransform(scrollYProgress, [0, 1], [-4, 2]);

  return (
    <section ref={ref} id="jr-about" className="py-24 sm:py-32 border-t border-[var(--line)] overflow-hidden">
      <div className="wrap !max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: cardY, rotate: cardRot }}
          className="lg:col-span-5 will-change-transform"
        >
          <div className="group jr-bento-tile aspect-[4/5] p-0 flex flex-col justify-between bg-[#191919] shadow-[0_28px_70px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <img
              src="/faiz-portrait.png"
              alt="Faiz Jihad Al Baihaqi"
              className="w-full h-full object-contain object-bottom pt-8 grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
            />
            <div className="absolute top-5 inset-x-6 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
              <span>{OWNER.city}</span>
              <span>GSA 2026</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 px-6 pb-5 pt-16 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent flex items-end justify-between text-xs text-white/70">
              <span>Politeknik Negeri Indramayu</span>
              <span className="font-bold text-white">IPK {OWNER.gpa}</span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 space-y-5">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 32 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="jr-note text-2xl text-[var(--muted)]">the short version</span>
            <h2 className="jr-display !text-[clamp(2.8rem,5.8vw,5.2rem)] mt-1">Who am I?</h2>
          </motion.div>

          <ScrollRevealText
            text={`I'm ${OWNER.fullName} — an Informatics Engineering student at Politeknik Negeri Indramayu obsessed with clean backend services, applied AI, and shipping software that actually works in production.`}
            className="text-xl sm:text-2xl text-[var(--ink)] leading-[1.45] font-semibold tracking-[-0.015em] max-w-[46ch]"
          />

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] text-[var(--ink-2)] leading-relaxed max-w-[54ch]"
          >
            I interned as a Backend Developer at <strong className="text-[var(--ink)]">IT Solution Yogyakarta</strong>{' '}
            building FastAPI REST services, databases, and Docker environments. On campus, I serve
            as <strong className="text-[var(--ink)]">Google Student Ambassador 2026</strong> and GDG
            Polindra member. Previously Head of Media Branding at{' '}
            <strong className="text-[var(--ink)]">Forum OSIS Jawa Barat</strong>.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

/* =====================================================================
   CERTIFICATES & LICENSES (LinkedIn Synced + Staggered Reveal)
   ===================================================================== */
const LINKEDIN_CERTS_URL = `${OWNER.linkedin}details/certifications/`;

interface RealCertificate {
  name: string;
  organizationName: string;
  shortOrg: string;
  dateLabel: string;
  issueYear?: number;
  issueMonth?: number;
  expirationYear?: number;
  expirationMonth?: number;
  certId?: string;
  verifyUrl: string;
  logo?: string;
  monogram?: string;
  isWhiteSvg?: boolean;
  note: string;
}

const VERIFIED_CERTIFICATES: RealCertificate[] = [
  {
    name: 'MAGMA Indonesia API Hack 2026: Youth Innovator',
    organizationName: 'Ministry of Energy & Mineral Resources (ESDM)',
    shortOrg: 'ESDM RI',
    dateLabel: 'Issued Dec 2026',
    issueYear: 2026,
    issueMonth: 12,
    certId: '10.Stf/GL.06/BGV/2026',
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/651723527/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    monogram: 'ESDM',
    note: 'Team IMAS (Politeknik Negeri Indramayu) using MAGMA Indonesia API for volcanic & geological innovation.',
  },
  {
    name: 'Industrial Internship Certificate — Full-Stack Dev',
    organizationName: 'IT Solution Yogyakarta',
    shortOrg: 'IT Solution Yogyakarta',
    dateLabel: '2026 · Internship',
    issueYear: 2026,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/340193428/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    logo: '/logos/laravel.svg',
    isWhiteSvg: true,
    note: 'Contributed to SIMPAD, Casablanca Lilrijal, Tobacco Factory ERP & Rute Kita (React.js, Laravel, REST API).',
  },
  {
    name: '2nd Place | KMIPN VIII 2026',
    organizationName: 'Politeknik Negeri Ujung Pandang (PNUP)',
    shortOrg: 'PNUP · KMIPN VIII',
    dateLabel: '2026 · National',
    issueYear: 2026,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1673366263/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    logo: '/logos/polindra.png',
    note: '2nd Place Poster Category & Team FANTASTIC Leader/Developer representing Politeknik Negeri Indramayu.',
  },
  {
    name: 'Google Student Ambassador Programme',
    organizationName: 'Google Student Ambassador Indonesia',
    shortOrg: 'Google Indonesia',
    dateLabel: '2026 · Ambassador',
    issueYear: 2026,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1939390090/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    logo: '/logos/google.svg',
    isWhiteSvg: true,
    note: 'Graduate from Google Student Ambassador Indonesia — skills: Google Gemini & developer advocacy.',
  },
  {
    name: 'AI Ethics',
    organizationName: 'IBM',
    shortOrg: 'IBM SkillsBuild',
    dateLabel: 'Issued Apr 2026 · Exp Apr 2030',
    issueYear: 2026,
    issueMonth: 4,
    expirationYear: 2030,
    expirationMonth: 4,
    certId: 'ALM-COURSE_4058927',
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1399563315/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    monogram: 'IBM',
    note: 'IBM SkillsBuild completion certificate covering responsible & ethical artificial intelligence.',
  },
  {
    name: 'Introduction to Generative AI',
    organizationName: 'IBM',
    shortOrg: 'IBM SkillsBuild',
    dateLabel: 'Issued Apr 2026 · Exp Apr 2030',
    issueYear: 2026,
    issueMonth: 4,
    expirationYear: 2030,
    expirationMonth: 4,
    certId: 'ALM-COURSE_4058859',
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1396501825/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    monogram: 'IBM',
    note: 'IBM SkillsBuild completion certificate in Generative AI foundations & real-world workflows.',
  },
  {
    name: 'Dasar-dasar dan Penggunaan Generatif AI',
    organizationName: 'CODEPOLITAN',
    shortOrg: 'CODEPOLITAN',
    dateLabel: 'Issued Apr 2026 · Exp Apr 2030',
    issueYear: 2026,
    issueMonth: 4,
    expirationYear: 2030,
    expirationMonth: 4,
    certId: 'CPRAI-CR/2026/IV/2251',
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1395371187/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    monogram: 'CP',
    note: 'Applied generative AI fundamentals for software & AI engineers.',
  },
  {
    name: 'Hackathon Participation (11th Standings)',
    organizationName: 'Universitas Gadjah Mada (UGM)',
    shortOrg: 'Universitas Gadjah Mada',
    dateLabel: '2026 · Hackathon',
    issueYear: 2026,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1748825821/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    logo: '/logos/ugm.svg',
    note: '11th in standings — AI Engineering & Python development at JOINTS UGM Hackathon.',
  },
  {
    name: 'Kolokium Kegiatan PSDMBP Tahun 2026',
    organizationName: 'Kementerian ESDM',
    shortOrg: 'Kementerian ESDM',
    dateLabel: 'Issued Dec 2026 · Exp Dec 2030',
    issueYear: 2026,
    issueMonth: 12,
    expirationYear: 2030,
    expirationMonth: 12,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1578206121/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    monogram: 'ESDM',
    note: 'Precision geological data as the foundation for downstreaming & national energy transition.',
  },
  {
    name: 'Hafiz Certificate (15 Juz)',
    organizationName: 'Al-Hikmah Cirebon',
    shortOrg: 'Al-Hikmah Cirebon',
    dateLabel: 'Issued Mar 2024 · Exp Apr 2031',
    issueYear: 2024,
    issueMonth: 3,
    expirationYear: 2031,
    expirationMonth: 4,
    verifyUrl:
      'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/overlay/Certifications/1839107532/treasury/?profileId=ACoAAFF5r6oBq86yVLGHQBl9e-UBlyaarctB3WU',
    logo: '/logos/al-hikmah.png',
    note: 'Tahfidz Al-Qur’an certification (15 Juz) at Al-Hikmah Cirebon.',
  },
];

export const CertificatesSection: React.FC = () => {
  const { prefersReducedMotion } = usePortfolio();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [previewCert, setPreviewCert] = useState<RealCertificate | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const getStep = () => {
    const el = trackRef.current;
    if (!el) return 380;
    const card = el.querySelector<HTMLElement>('[data-cert-slide]');
    return card ? card.offsetWidth + 16 : 380;
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(VERIFIED_CERTIFICATES.length - 1, index));
    el.scrollTo({
      left: clamped * getStep(),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveIdx(clamped);
  };

  const slideBy = (dir: -1 | 1) => {
    scrollToIndex(activeIdx + dir);
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / Math.max(1, getStep()));
    setActiveIdx(Math.max(0, Math.min(VERIFIED_CERTIFICATES.length - 1, idx)));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      slideBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slideBy(-1);
    }
  };

  const copyCredentialId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <section
      id="jr-certificates"
      className="py-24 sm:py-32 bg-[#F6F4F0] text-[#141413] border-y border-[#E2DDD4] overflow-hidden"
    >
      <div className="wrap !max-w-[1220px]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-serif italic text-[14px] sm:text-[15px] text-[#6B665E] block mb-1.5 tracking-[0.01em]">
              verified credentials · swipe or use arrows
            </span>
            <h2 className="jr-display !text-[clamp(2.5rem,5.2vw,4.5rem)] !leading-[0.86] text-[#141413]">
              <DecodeText text="Licenses & Certificates." durationMs={820} />
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              disabled={activeIdx === 0}
              aria-label="Previous certificate"
              className="w-11 h-11 rounded-xl border border-[#D8D2C8] bg-[#EFECE6] text-[#141413] grid place-items-center cursor-pointer transition-colors hover:bg-[#141413] hover:text-[#F6F4F0] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[#EFECE6] disabled:hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              disabled={activeIdx >= VERIFIED_CERTIFICATES.length - 1}
              aria-label="Next certificate"
              className="w-11 h-11 rounded-xl border border-[#D8D2C8] bg-[#EFECE6] text-[#141413] grid place-items-center cursor-pointer transition-colors hover:bg-[#141413] hover:text-[#F6F4F0] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[#EFECE6] disabled:hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={LINKEDIN_CERTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View all LinkedIn licenses and certificates (opens in a new tab)"
              className="ml-1 inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#141413] text-[#F6F4F0] text-[13.5px] font-semibold no-underline transition-colors hover:bg-[#2B2A27] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              <Linkedin className="w-4 h-4" />
              <span>View All</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>

        {/* Horizontal Snap Carousel with Right-Edge Peek Fade Mask */}
        <div className="relative" onKeyDown={handleKeyDown}>
          <div
            ref={trackRef}
            onScroll={handleScroll}
            tabIndex={0}
            role="region"
            aria-label="Licenses and certificates carousel"
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 pr-8 focus:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {VERIFIED_CERTIFICATES.map((cert, idx) => (
              <motion.article
                key={cert.name}
                data-cert-slide
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  delay: Math.min(idx * 0.04, 0.2),
                }}
                className="group snap-start shrink-0 w-[86%] sm:w-[calc(50%-8px)] lg:w-[31.2%] rounded-[20px] bg-white border border-black/[0.07] p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-black/[0.15] hover:shadow-[0_24px_60px_-24px_rgba(20,20,19,0.16)]"
              >
                {/* Top Meta Row: Logo + Single-Line Issuer + Oversized Index */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-9 w-9 rounded-[10px] bg-[#F6F4F0] border border-black/[0.06] p-1.5 flex items-center justify-center shrink-0">
                      {cert.logo ? (
                        <img
                          src={cert.logo}
                          alt={cert.shortOrg}
                          loading="lazy"
                          className={`max-h-full max-w-full object-contain ${
                            cert.isWhiteSvg ? 'brightness-0' : ''
                          }`}
                        />
                      ) : (
                        <span className="font-mono font-bold text-[9px] tracking-tight text-[#141413]">
                          {cert.monogram}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B665E] whitespace-nowrap truncate">
                      {cert.shortOrg}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] font-medium tabular-nums text-[#B5AFA5] group-hover:text-[#141413] transition-colors shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Title — Aligned Baseline Across All Cards */}
                <h3 className="mt-6 text-[19px] font-bold leading-[1.22] tracking-[-0.025em] text-[#141413] line-clamp-2 min-h-[47px]">
                  {cert.name}
                </h3>

                {/* Subtle Pill Metadata Row */}
                <div className="mt-3 flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F6F4F0] border border-black/[0.06] font-mono text-[10.5px] tabular-nums text-[#5C574F] whitespace-nowrap shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {cert.dateLabel}
                  </span>
                  {cert.certId && (
                    <span className="font-mono text-[10px] text-[#8E887E] truncate">
                      ID {cert.certId}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#5C574F] line-clamp-3 mb-7">
                  {cert.note}
                </p>

                {/* Minimal Modern Footer */}
                <div className="mt-auto pt-4 border-t border-black/[0.07] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCopiedId(false);
                      setPreviewCert(cert);
                    }}
                    className="group/btn inline-flex items-center gap-1.5 bg-transparent border-0 p-0 text-[12.5px] font-semibold text-[#141413] hover:text-[#6B665E] cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    <span className="underline decoration-black/20 underline-offset-4 group-hover/btn:decoration-black">
                      Preview
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                  <AddToLinkedInButton
                    cert={{
                      name: cert.name,
                      organizationName: cert.organizationName,
                      issueYear: cert.issueYear,
                      issueMonth: cert.issueMonth,
                      expirationYear: cert.expirationYear,
                      expirationMonth: cert.expirationMonth,
                      certId: cert.certId,
                    }}
                    label="Add to Profile"
                    className="!min-h-[34px] !px-3.5 !rounded-full !text-[11.5px] !font-semibold !bg-[#141413] hover:!bg-[#0A66C2] !text-white !border-0 transition-colors shrink-0"
                  />
                </div>
              </motion.article>
            ))}
          </div>

          {/* Intentional Right-Edge Fade Mask */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-0 right-0 bottom-3 w-16 bg-gradient-to-l from-[#F6F4F0] via-[#F6F4F0]/65 to-transparent"
          />
        </div>

        {/* Bottom Progress Bar */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Certificate slides">
            {VERIFIED_CERTIFICATES.map((c, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={c.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to certificate ${idx + 1}: ${c.name}`}
                  onClick={() => scrollToIndex(idx)}
                  className="p-1 bg-transparent border-0 cursor-pointer flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] rounded-full"
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className={`block h-[5px] rounded-full transition-colors ${
                      isActive ? 'w-6 bg-[#141413]' : 'w-[5px] bg-[#C9C3B8] hover:bg-[#8E887E]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[12px] font-medium tabular-nums text-[#6B665E]">
            {String(activeIdx + 1).padStart(2, '0')} / {String(VERIFIED_CERTIFICATES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-[96] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#F6F4F0] border border-[#E2DDD4] p-6 sm:p-7 text-[#141413]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-12 w-12 rounded-xl bg-white border border-black/[0.08] p-2 flex items-center justify-center shrink-0">
                  {previewCert.logo ? (
                    <img
                      src={previewCert.logo}
                      alt={previewCert.shortOrg}
                      className={`max-h-full max-w-full object-contain ${
                        previewCert.isWhiteSvg ? 'brightness-0' : ''
                      }`}
                    />
                  ) : (
                    <span className="font-mono font-bold text-[11px] text-[#141413]">
                      {previewCert.monogram}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B665E]">
                    {previewCert.organizationName}
                  </div>
                  <h3 id="cert-preview-title" className="text-[19px] font-semibold leading-snug mt-0.5">
                    {previewCert.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-xl border border-[#D8D2C8] bg-[#EFECE6] text-[#141413] grid place-items-center cursor-pointer hover:bg-[#141413] hover:text-[#F6F4F0] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-[#EFECE6] border border-[#E2DDD4] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="text-[#6B665E]">Issued / Validity</span>
                <span className="font-mono tabular-nums text-[#141413] font-medium">
                  {previewCert.dateLabel}
                </span>
              </div>
              {previewCert.certId && (
                <div className="flex items-center justify-between gap-2 text-[12px] pt-2.5 border-t border-black/[0.06]">
                  <span className="text-[#6B665E]">Credential ID</span>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[#141413] font-medium truncate">
                      {previewCert.certId}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCredentialId(previewCert.certId!)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#D8D2C8] bg-white text-[11px] font-semibold text-[#141413] cursor-pointer hover:bg-[#141413] hover:text-white transition-colors shrink-0"
                    >
                      {copiedId ? (
                        <>
                          <Check className="w-3 h-3" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
              <p className="pt-2.5 border-t border-black/[0.06] text-[13.5px] leading-[1.6] text-[#4A4640]">
                {previewCert.note}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={previewCert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#141413] text-[#F6F4F0] text-[13px] font-semibold no-underline hover:bg-[#2B2A27] transition-colors"
              >
                <span>Open on LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <AddToLinkedInButton
                cert={{
                  name: previewCert.name,
                  organizationName: previewCert.organizationName,
                  issueYear: previewCert.issueYear,
                  issueMonth: previewCert.issueMonth,
                  expirationYear: previewCert.expirationYear,
                  expirationMonth: previewCert.expirationMonth,
                  certId: previewCert.certId,
                }}
                label="Add to Profile"
                className="!min-h-[40px] !px-4 !rounded-xl !text-[13px] !bg-[#0A66C2] hover:!bg-[#004182] !text-white !border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

/* =====================================================================
   SECTION 07 — INTERACTIVE POLAROID PLAYGROUND
   Fan-Out Explosion on Scroll! Drag · Double-click Zoom · Tidy up · Shuffle
   ===================================================================== */
interface PolaroidItem {
  id: string;
  title: string;
  meta: string;
  imageUrl: string;
  tidyX: number;
  tidyY: number;
  initX: number;
  initY: number;
  rot: number;
  z: number;
}

const POLAROID_SEED: PolaroidItem[] = [
  { id: 'pl-1', title: 'Kost H Royani', meta: 'Indramayu · React 19', imageUrl: '/projects/kost-hroyani.png', tidyX: 4, tidyY: 6, initX: 14, initY: 14, rot: -11, z: 2 },
  { id: 'pl-2', title: 'P.A.D.I.', meta: 'KMIPN VIII · Smart Farming', imageUrl: '/projects/padi-smart-farming.jpg', tidyX: 29, tidyY: 6, initX: 29, initY: 4, rot: -4, z: 3 },
  { id: 'pl-3', title: 'TEMAN DAFTAR', meta: 'Sinarmas × Meta', imageUrl: '/projects/teman-daftar.jpg', tidyX: 54, tidyY: 6, initX: 50, initY: 8, rot: 7, z: 4 },
  { id: 'pl-4', title: 'DVDs Zone UK', meta: 'Supabase · Stripe', imageUrl: '/projects/dvds-hero.jpg', tidyX: 76, tidyY: 6, initX: 60, initY: 16, rot: 12, z: 2 },
  { id: 'pl-5', title: 'BSQ ALL-FIVE', meta: 'Cirebon · 3D Web', imageUrl: '/projects/basketball-team.png', tidyX: 4, tidyY: 50, initX: 24, initY: 32, rot: -7, z: 5 },
  { id: 'pl-6', title: 'SIMPAD', meta: 'Laravel · Filament v3', imageUrl: '/projects/simpad-sekolah.png', tidyX: 29, tidyY: 50, initX: 42, initY: 26, rot: 5, z: 6 },
  { id: 'pl-7', title: 'CPO Sport', meta: 'Badminton Booking', imageUrl: '/projects/cpo-sport-home.png', tidyX: 54, tidyY: 50, initX: 54, initY: 36, rot: -9, z: 3 },
  { id: 'pl-8', title: 'Campus Expo 26', meta: 'ILMA Al-Hikmah', imageUrl: '/projects/webcexpo26.png', tidyX: 76, tidyY: 50, initX: 34, initY: 42, rot: 2, z: 4 },
];

export const PlaygroundSection: React.FC = () => {
  const boardRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = usePortfolio();
  const [items, setItems] = useState(
    POLAROID_SEED.map((it) => ({ ...it, x: it.initX, y: it.initY })),
  );
  const [topZ, setTopZ] = useState(12);
  const [zoomed, setZoomed] = useState<PolaroidItem | null>(null);

  const bringFront = (id: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, z: nextZ } : it)));
  };

  const handleTidy = () => {
    setItems((prev) =>
      prev.map((it, idx) => ({ ...it, x: it.tidyX, y: it.tidyY, rot: 0, z: idx + 1 })),
    );
  };

  const handleShuffle = () => {
    setItems((prev) =>
      prev.map((it) => ({
        ...it,
        x: Math.round(12 + Math.random() * 54),
        y: Math.round(4 + Math.random() * 38),
        rot: Math.round((Math.random() - 0.5) * 24),
      })),
    );
  };

  return (
    <section id="jr-playground" className="py-24 sm:py-32 overflow-hidden">
      <div className="wrap !max-w-[1180px] text-center">
        <motion.h2
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 36 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="jr-display !text-[clamp(2.6rem,6vw,5.2rem)] !leading-[0.84]"
        >
          <span className="block">What I Do When</span>
          <span className="block">Nobody Needs a Logo.</span>
        </motion.h2>

        {/* Polaroids Fan Out Dramatically from Center on Scroll! */}
        <div ref={boardRef} className="relative hidden sm:block w-full h-[500px] mt-10 mx-auto">
          {items.map((it, idx) => (
            <motion.div
              key={it.id}
              drag
              dragConstraints={boardRef}
              dragElastic={0.14}
              dragMomentum={true}
              onPointerDown={() => bringFront(it.id)}
              onDoubleClick={() => setZoomed(it)}
              initial={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, left: '40%', top: '26%', rotate: 0, scale: 0.7 }
              }
              whileInView={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 1, left: `${it.x}%`, top: `${it.y}%`, rotate: it.rot, scale: 1 }
              }
              viewport={{ once: true, amount: 0.2 }}
              animate={{ left: `${it.x}%`, top: `${it.y}%`, rotate: it.rot }}
              transition={{ type: 'spring', stiffness: 130, damping: 18, delay: idx * 0.055 }}
              whileDrag={{ scale: 1.07, cursor: 'grabbing' }}
              style={{ zIndex: it.z, position: 'absolute', width: '215px' }}
              className="bg-white p-2.5 pb-6 rounded-[2px] shadow-[0_24px_54px_rgba(0,0,0,0.72)] cursor-grab select-none touch-none text-left"
            >
              <div className="aspect-[4/4.3] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={it.imageUrl}
                  alt={it.title}
                  draggable={false}
                  className="w-full h-full object-cover object-center pointer-events-none"
                />
              </div>
              <div className="flex items-center justify-between pt-2 text-[9px] text-black/65 font-medium">
                <span className="truncate font-bold text-black/80">◎ {it.title}</span>
                <span className="shrink-0 ml-1">{it.meta}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:hidden mt-10">
          {items.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setZoomed(it)}
              className="bg-white p-2 pb-4 rounded-[2px] text-left cursor-pointer shadow-xl border-0"
            >
              <div className="aspect-square overflow-hidden bg-[#1a1a1a]">
                <img src={it.imageUrl} alt={it.title} className="w-full h-full object-cover" />
              </div>
              <div className="pt-1.5 text-[10px] font-bold text-black truncate">{it.title}</div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-[14px] text-[var(--ink-2)]">
          Move things around. Double-click for a closer look.
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" onClick={handleTidy} className="jr-btn w-[144px]">
            Tidy up
          </button>
          <button type="button" onClick={handleShuffle} className="jr-btn w-[144px]">
            Shuffle
          </button>
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white p-4 pb-6 rounded-[4px] shadow-2xl text-black"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-extrabold text-base">{zoomed.title}</div>
                <div className="text-xs text-black/60">{zoomed.meta}</div>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close zoom preview"
                className="w-9 h-9 rounded-full border border-black/20 bg-transparent text-black grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-[#111]">
              <img src={zoomed.imageUrl} alt={zoomed.title} className="w-full h-full object-cover object-top" />
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

/* =====================================================================
   SECTION 08 — FINAL CTA (Scroll-Zoom Scale Punch!)
   SECTION 09 — CLOSING MARQUEE FOOTER
   ===================================================================== */
export const FinalCtaAndFooter: React.FC = () => {
  const { prefersReducedMotion } = usePortfolio();
  const ctaRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'center center'],
  });
  const headlineScale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.7], [0.25, 1]);

  return (
    <>
      <section ref={ctaRef} id="jr-contact" className="py-28 sm:py-36 border-t border-[var(--line)] overflow-hidden">
        <div className="wrap !max-w-[1100px] flex flex-col items-center text-center">
          <TrackingEyes size="sm" />
          <span className="jr-note text-2xl text-[var(--muted)] mt-3">
            still scrolling? might as well say hi
          </span>

          <motion.h2
            style={prefersReducedMotion ? undefined : { scale: headlineScale, opacity: headlineOpacity }}
            className="jr-display !text-[clamp(3.2rem,8vw,7rem)] !leading-[0.84] mt-5 will-change-transform"
          >
            Fine. I&apos;ll do it.
          </motion.h2>

          <ScrollRevealText
            text="I've debugged almost every kind of broken system I've ever touched. I'd happily debug and ship yours too."
            className="mt-6 text-[var(--ink)] text-base sm:text-xl font-medium max-w-[42ch] leading-relaxed"
          />

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${OWNER.email}`} className="jr-btn">
              <Mail className="w-4 h-4" />
              <span>Work with me.</span>
            </a>
            <a
              href={OWNER.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="jr-btn-ghost"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] pt-12 pb-10 overflow-hidden">
        <div className="space-y-2 pb-12">
          <Marquee
            items={['BACKEND OOMPA LOOMPA', 'CLEAN COMPILATION', 'FASTAPI · DOCKER · AI']}
            direction="left"
            duration={26}
            itemClassName="jr-display !text-[clamp(2.4rem,6vw,5.2rem)] text-[var(--ink)]"
            separator="—"
          />
          <Marquee
            items={['ANNOYINGLY EFFECTIVE', '47 PUBLIC REPOS', 'GOOGLE AMBASSADOR 2026']}
            direction="right"
            duration={30}
            itemClassName="jr-display !text-[clamp(2.4rem,6vw,5.2rem)] text-[var(--muted)]"
            separator="—"
          />
        </div>

        <div className="wrap !max-w-[1200px] border-t border-[var(--line)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <span>
            © {new Date().getFullYear()} {OWNER.fullName} · Indramayu, Indonesia
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href={OWNER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
            <a href={OWNER.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--ink-2)] hover:text-[var(--ink)] no-underline">
              <Instagram className="w-3.5 h-3.5" /> Instagram
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

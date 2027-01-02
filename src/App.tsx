import React from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { TRANSLATIONS } from './data/translations';
import { useLenis } from './hooks/useLenis';
import { StudioHeader } from './components/StudioHeader';
import { OrbitHero } from './components/ui/orbit-cards-hero';
import { WelcomeSplash } from './components/WelcomeSplash';
import { Marquee } from './components/Marquee';
import { BentoShowcase } from './components/BentoShowcase';
import {
  AboutSection,
  CertificatesSection,
  ClientsSection,
  FinalCtaAndFooter,
  PlaygroundSection,
  ServicesSection,
} from './components/MasterSections';
import { TechStackSection } from './components/TechStackSection';
import { ClientMapSection } from './components/ClientMapSection';
import { WorkPage } from './pages/WorkPage';
import { CaseFilePage } from './pages/CaseFilePage';
import { AdminPage } from './pages/AdminPage';
import { PrdBuilderPage } from './pages/PrdBuilderPage';
import ColorBends from './components/ColorBends/ColorBends';
import { FloatingAiChat } from './components/FloatingAiChat';

const HomePage: React.FC = () => {
  const { lang } = usePortfolio();
  const t = TRANSLATIONS[lang];
  return (
    <>
      {/* Section 01 — Orbit 3D Glass Cards Hero */}
      <OrbitHero />

      {/* Seamless Hero-to-Work Marquee Ribbon */}
      <div className="border-y border-[var(--line)] py-4 bg-[var(--surface)]/50">
        <Marquee
          items={t.marquee}
          direction="left"
          duration={24}
          itemClassName="jr-display !text-[clamp(1.5rem,3vw,2.6rem)] text-[var(--ink)]"
          separator="✦"
        />
      </div>

    {/* Section 03 — Selected Work / Sticky Stack Bento Portfolio */}
    <BentoShowcase />

    {/* Section 04 — Clients Logo Gallery & Marquee */}
    <ClientsSection />

    {/* Signal Map — Interactive Client Distribution */}
    <ClientMapSection />

    {/* Section 05 — Services (6 Editorial Categories) */}
    <ServicesSection />

    {/* Tech Stack — 2×2 Architectural Grid + Official SVG Strip */}
    <TechStackSection />

    {/* Section 06 — About ("Who am I?") */}
    <AboutSection />

    {/* Certificates & Licenses (Linked directly to LinkedIn Certifications) */}
    <CertificatesSection />

    {/* Section 07 — Interactive Draggable Playground (Drag · Double-Click Zoom · Tidy Up · Shuffle) */}
    <PlaygroundSection />

      {/* Section 08 — Final CTA & Section 09 — Closing Marquee Footer */}
      <FinalCtaAndFooter />
    </>
  );
};

const ScrollProgressHairline: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[var(--ink)] z-[80] origin-left pointer-events-none"
      style={{ scaleX }}
    />
  );
};

const AppShell: React.FC = () => {
  const { route, activeSlug, prefersReducedMotion, shift } = usePortfolio();
  const routeKey = route === 'case' ? `case-${activeSlug}` : route;
  const showColorBends = !prefersReducedMotion && route !== 'admin';

  // Enable Lenis smooth scrolling synced with GSAP ScrollTrigger on portfolio views
  useLenis(route !== 'admin');

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] relative">
      {showColorBends && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
            shift === 'day' ? 'opacity-[0.18]' : 'opacity-[0.38]'
          }`}
        >
          <ColorBends
            colors={['#ff5c7a', '#8a5cff', '#00ffd1']}
            rotation={90}
            speed={0.2}
            scale={1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={1}
            noise={0.12}
            parallax={0.5}
            iterations={1}
            intensity={1.5}
            bandWidth={6}
            transparent
          />
        </div>
      )}
      <WelcomeSplash />
      <div className="studio-grain" aria-hidden="true" />
      {!prefersReducedMotion && route !== 'admin' && <ScrollProgressHairline />}
      <StudioHeader />
      <main id="main" className="relative z-10">
        {prefersReducedMotion ? (
          <div key={routeKey}>
            {route === 'home' && <HomePage />}
            {route === 'work' && <WorkPage />}
            {route === 'case' && <CaseFilePage />}
            {route === 'prd' && <PrdBuilderPage />}
            {route === 'admin' && <AdminPage />}
          </div>
        ) : (
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {route === 'home' && <HomePage />}
            {route === 'work' && <WorkPage />}
            {route === 'case' && <CaseFilePage />}
            {route === 'prd' && <PrdBuilderPage />}
            {route === 'admin' && <AdminPage />}
          </motion.div>
        )}
      </main>
      <FloatingAiChat />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <AppShell />
      </PortfolioProvider>
    </MotionConfig>
  );
};

export default App;

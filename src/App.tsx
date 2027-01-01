import React from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { useLenis } from './hooks/useLenis';
import { StudioHeader } from './components/StudioHeader';
import { StudioHero } from './components/StudioHero';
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
import { WorkPage } from './pages/WorkPage';
import { CaseFilePage } from './pages/CaseFilePage';
import { AdminPage } from './pages/AdminPage';

const HomePage: React.FC = () => (
  <>
    {/* Section 01 (Hero) & Section 02 (Experience Statement — Pinned Depth Transition) */}
    <StudioHero />

    {/* Seamless Hero-to-Work Marquee Ribbon */}
    <div className="border-y border-[var(--line)] py-4 bg-[var(--surface)]/50">
      <Marquee
        items={[
          'BACKEND OOMPA LOOMPA',
          'ANNOYINGLY EFFECTIVE',
          'FASTAPI · LARAVEL · FLUTTER',
          'AI & RAG WORKFLOWS',
        ]}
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

    {/* Section 08 — Final CTA ("Fine. I'll do it.") & Section 09 — Closing Marquee Footer */}
    <FinalCtaAndFooter />
  </>
);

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
  const { route, activeSlug, prefersReducedMotion } = usePortfolio();
  const routeKey = route === 'case' ? `case-${activeSlug}` : route;

  // Enable Lenis smooth scrolling synced with GSAP ScrollTrigger on portfolio views
  useLenis(route !== 'admin');

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <WelcomeSplash />
      <div className="studio-grain" aria-hidden="true" />
      {!prefersReducedMotion && route !== 'admin' && <ScrollProgressHairline />}
      <StudioHeader />
      <main id="main">
        {prefersReducedMotion ? (
          <div key={routeKey}>
            {route === 'home' && <HomePage />}
            {route === 'work' && <WorkPage />}
            {route === 'case' && <CaseFilePage />}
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
            {route === 'admin' && <AdminPage />}
          </motion.div>
        )}
      </main>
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

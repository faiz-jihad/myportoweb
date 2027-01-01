import React from 'react';
import ClothingRailHero, { type RailGarment } from './ui/product-rail-gallery';
import { usePortfolio } from '../context/PortfolioContext';
import { TRANSLATIONS } from '../data/translations';

const TECH_RAIL_ITEMS: RailGarment[] = [
  {
    id: 'fastapi',
    name: 'FastAPI',
    kind: 'tee',
    color: '#18181B',
    tag: 'API',
    logo: '/logos/fastapi.svg',
    description: 'High-throughput async Python REST APIs for AI inference, RAG & backend services.',
    details: ['Python 3.11+', 'Async REST', 'OpenAPI', 'AURA-JKN & MataCeria'],
  },
  {
    id: 'laravel',
    name: 'Laravel 11/12',
    kind: 'hoodie',
    color: '#991B1B',
    tag: 'PHP',
    logo: '/logos/laravel.svg',
    description: 'Structured web backends with Filament v3, Reverb realtime, and clean Eloquent schemas.',
    details: ['Laravel 11/12', 'Filament v3', 'Reverb', 'SIMPAD & P.A.D.I.'],
  },
  {
    id: 'nextjs',
    name: 'React & Next.js',
    kind: 'tee',
    color: '#111214',
    tag: 'WEB',
    logo: '/logos/nextdotjs.svg',
    description: 'Production frontends in React 19, Next.js 14, TypeScript & Tailwind CSS.',
    details: ['React 19', 'Next.js 14', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    kind: 'shirt',
    color: '#1D4ED8',
    tag: 'APP',
    logo: '/logos/flutter.svg',
    description: 'Cross-platform mobile apps connected to realtime APIs and AI screening pipelines.',
    details: ['Flutter 3.x', 'Dart', 'Android', 'RETIVA & P.A.D.I.'],
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    kind: 'knit',
    color: '#B45309',
    tag: 'ML',
    logo: '/logos/pytorch.svg',
    description: 'Applied deep learning, Hetero R-GCN graph networks & MobileNetV2 computer vision.',
    details: ['PyTorch Geometric', 'MobileNetV2', 'XAI', 'AURA-JKN'],
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    kind: 'jacket',
    color: '#312E81',
    tag: 'AI',
    logo: '/logos/google-gemini.svg',
    description: 'Grounded LLM copilots, agentic research tools & RAG workflows.',
    details: ['Gemini AI', 'RAG', 'Prompt Design', 'AI-Agentku'],
  },
  {
    id: 'docker',
    name: 'Docker',
    kind: 'tee',
    color: '#0369A1',
    tag: 'OPS',
    logo: '/logos/docker.svg',
    description: 'Containerized local dev & reproducible production deployments across stacks.',
    details: ['Docker', 'Compose', 'CI/CD', 'Microservices'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    kind: 'hoodie',
    color: '#166534',
    tag: 'DB',
    logo: '/logos/supabase.svg',
    description: 'Managed Postgres with Row Level Security, Auth & object storage.',
    details: ['PostgreSQL', 'RLS Policies', 'Auth', 'Storage'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    kind: 'tee',
    color: '#EFEBE2',
    logoInvert: true,
    tag: 'CI',
    logo: '/logos/vercel.svg',
    description: 'Fast global edge deployments for React, Vite & Next.js production apps.',
    details: ['Edge CDN', 'Preview URLs', 'Auto Deploy', 'Live Sites'],
  },
  {
    id: 'github',
    name: 'GitHub',
    kind: 'coat',
    color: '#27272A',
    tag: 'GIT',
    logo: '/logos/github.svg',
    description: '47+ public repositories with automated workflows, documentation & clean versioning.',
    details: ['47+ Repos', 'Actions', 'Open Source', 'faiz-jihad'],
  },
];

export const TechStackSection: React.FC = () => {
  const { lang } = usePortfolio();
  const ts = TRANSLATIONS[lang].techStack;
  return (
    <div id="jr-stack" className="border-t border-[var(--line)]">
      <ClothingRailHero
        items={TECH_RAIL_ITEMS}
        eyebrow={ts.eyebrow}
        heading={ts.heading}
        caption={ts.caption}
        autoplay
        interval={2400}
        hanger="wood"
      />
    </div>
  );
};

export type ProjectStatus = 'live' | 'soon' | 'redacted';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  status: ProjectStatus;
  featured: boolean;
  url: string;
  summary: string;
  caseFileNumber: string;
  client: string;
  problem: string;
  fix: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  accentColor: string;
  surfaceTheme: 'cream' | 'noir' | 'crimson' | 'forest' | 'slate';
  imageUrl?: string;
}

export const OWNER = {
  fullName: 'Faiz Jihad Al Baihaqi',
  shortName: 'Faiz Al Baihaqi',
  monogram: 'FB',
  bioQuote: 'Lost in the poetry of a clean compilation.',
  roleLine: 'Backend Developer, AI Engineer & Google Student Ambassador 2026.',
  tagline:
    'Lost in the poetry of a clean compilation. FastAPI, Laravel, Flutter, Docker, and applied AI systems built from Indramayu.',
  city: 'Indramayu, Jawa Barat',
  country: 'Indonesia',
  timezone: 'Asia/Jakarta',
  email: 'faizalba74@gmail.com',
  github: 'https://github.com/faiz-jihad',
  whatsappDisplay: '+62 858-4680-1239',
  whatsappHref:
    'https://wa.me/6285846801239?text=Halo%20Faiz%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.',
  instagram: 'https://www.instagram.com/faizalbaihaqi_/',
  linkedin: 'https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/',
  campus: 'Politeknik Negeri Indramayu',
  major: 'D-III Teknik Informatika (2024–2026)',
  gpa: '3.86',
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'p-1',
    slug: 'kost-h-royani',
    title: 'Kost H Royani',
    category: 'Property Website · SEO / GEO / AEO',
    location: 'Indramayu, ID',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://kost-hroyani.vercel.app',
    summary:
      'Editorial property website for Kost H Royani (Jatibarang, Indramayu) built with React 19, Vite 8 & Tailwind v4 with full SEO, GEO & AEO optimization.',
    caseFileNumber: 'FILE 01',
    client: 'Kost H Royani — Indramayu',
    problem:
      'Prospective tenants searching Google or AI answer engines needed clear room tours, facilities, pricing, and instant WhatsApp booking on mobile.',
    fix: 'Designed a warm editorial landing site using React 19, Vite 8, and Tailwind CSS v4 with bilingual toggle, room showcase, and structured SEO/GEO/AEO metadata.',
    outcome:
      'Live in production with fast mobile load times and direct WhatsApp inquiry conversion.',
    metrics: [
      { label: 'Frontend', value: 'React 19 + Vite' },
      { label: 'Search', value: 'SEO / GEO / AEO' },
      { label: 'Deploy', value: 'Vercel Live' },
    ],
    tags: ['React 19', 'Tailwind v4', 'SEO', 'Live'],
    accentColor: '#D49854',
    surfaceTheme: 'cream',
    imageUrl: '/projects/kost-hroyani.png',
  },
  {
    id: 'p-2',
    slug: 'bsq-all-five',
    title: 'BSQ ALL-FIVE',
    category: '3D Franchise Sports Portal',
    location: 'Cirebon, ID',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://web-basketball-team.vercel.app',
    summary:
      'Cinematic basketball franchise web portal featuring an interactive draggable 3D basketball showcase, roster, matches, tickets, and shop.',
    caseFileNumber: 'FILE 02',
    client: 'BSQ ALL-FIVE — Al Hikmah Cirebon',
    problem:
      'A competitive basketball team wanted a standout digital home beyond static social posts—complete with roster, schedule, ticketing, and merch.',
    fix: 'Engineered a dark cinematic TypeScript portal with interactive 3D basketball controls, fluid micro-animations, admin controls, and modular franchise pages.',
    outcome:
      'Deployed live on Vercel delivering an energetic, athlete-first showcase.',
    metrics: [
      { label: 'Language', value: 'TypeScript' },
      { label: 'Visual', value: '3D Interactive' },
      { label: 'Deploy', value: 'Vercel Live' },
    ],
    tags: ['TypeScript', '3D Web', 'Sports', 'Live'],
    accentColor: '#EE5A43',
    surfaceTheme: 'noir',
    imageUrl: '/projects/basketball-team.png',
  },
  {
    id: 'p-3',
    slug: 'web-cexpo-26',
    title: 'Campus Expo 2026',
    category: 'Event Portal & Registration',
    location: 'Cirebon, ID',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://webcexpo26.vercel.app',
    summary:
      'Official landing page and event information portal for Campus Expo 2026 (ILMA Al-Hikmah Cirebon) with countdown, speakers, rundown, and registration.',
    caseFileNumber: 'FILE 03',
    client: 'ILMA Al-Hikmah Cirebon',
    problem:
      'Students needed one reliable portal for speakers, schedules, divisions, partners, and registration ahead of Campus Expo 2026.',
    fix: 'Built a crisp, responsive event portal with live countdown timer, speaker showcase, partner strip, and direct registration CTA.',
    outcome:
      'Deployed cleanly on Vercel and GitHub Pages for fast access across student phones.',
    metrics: [
      { label: 'Event', value: 'CEXPO 2026' },
      { label: 'Stack', value: 'HTML / CSS / JS' },
      { label: 'Deploy', value: 'Vercel Live' },
    ],
    tags: ['Event Portal', 'Frontend', 'Live'],
    accentColor: '#E0A04E',
    surfaceTheme: 'slate',
    imageUrl: '/projects/webcexpo26.png',
  },
  {
    id: 'p-4',
    slug: 'aura-jkn',
    title: 'AURA-JKN',
    category: 'BPJS Healthkathon 2026 · Graph AI',
    location: 'National Hackathon',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/Healthkathon-BPJS-KESEHATAN',
    summary:
      'Autonomous relational anti-fraud system detecting phantom & repeat billing using Hetero R-GCN / GraphSAGE, XAI, and an LLM Audit Copilot.',
    caseFileNumber: 'FILE 04',
    client: 'BPJS Kesehatan — Healthkathon 2026',
    problem:
      'Healthcare claim audits miss coordinated phantom billing and repeat billing patterns when evaluating claims in isolation.',
    fix: 'Built a hybrid ML + LLM decision-support platform combining PyTorch Geometric heterogeneous graph networks with FastAPI, Next.js 14, and PostgreSQL.',
    outcome:
      'Delivers explainable risk scores and audit-ready copilot narratives for healthcare investigators.',
    metrics: [
      { label: 'AI Engine', value: 'R-GCN + LLM' },
      { label: 'Backend', value: 'FastAPI + PG' },
      { label: 'Frontend', value: 'Next.js 14' },
    ],
    tags: ['PyTorch', 'FastAPI', 'Next.js', 'Hackathon'],
    accentColor: '#1E513D',
    surfaceTheme: 'forest',
    imageUrl: '/projects/aura-jkn.png',
  },
  {
    id: 'p-5',
    slug: 'retiva-ugm',
    title: 'RETIVA',
    category: 'Joints UGM Hackathon · Health AI',
    location: 'Yogyakarta, ID',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/Hackathon-Joint-UGM',
    summary:
      'National diabetic retinopathy screening platform built with Clean Architecture across Next.js 14, Flutter mobile app, and dedicated AI service.',
    caseFileNumber: 'FILE 05',
    client: 'Hackathon Joint UGM (2★)',
    problem:
      'Early diabetic retinopathy screening is bottlenecked by specialist availability across regional clinics.',
    fix: 'Architected a multi-platform screening system pairing a Next.js 14 web core, Flutter 3.x Android app, Prisma database layer, and AI inference service.',
    outcome:
      'Earned 2 stars on GitHub with full architecture docs, security compliance notes, and automated test reports.',
    metrics: [
      { label: 'Pattern', value: 'Clean Arch' },
      { label: 'Clients', value: 'Web + Flutter' },
      { label: 'Domain', value: 'Retina AI' },
    ],
    tags: ['Next.js 14', 'Flutter', 'Prisma', 'AI'],
    accentColor: '#B1261A',
    surfaceTheme: 'crimson',
    imageUrl: '/projects/retiva-ugm.png',
  },
  {
    id: 'p-6',
    slug: 'padi-smart-farming',
    title: 'P.A.D.I.',
    category: 'KMIPN VIII 2026 · Smart Farming',
    location: 'Polindra · National',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/padi-smart-farming',
    summary:
      'Predictive Agriculture & Disease Intelligence platform for rice farmers: AI/RAG disease detection, AWD irrigation monitoring, and harvest marketplace.',
    caseFileNumber: 'FILE 06',
    client: 'KMIPN VIII 2026 — Team Fantastic',
    problem:
      'Rice farmers face yield losses from late disease detection, imprecise fertilizer dosing, and fragmented harvest sales.',
    fix: 'Unified Flutter mobile app, Laravel + Reverb real-time backend, FastAPI AI service, Gemini integration, and MySQL into one farmer-first ecosystem.',
    outcome:
      'Comprehensive agritech decision-support suite spanning pre-planting prediction through post-harvest commerce.',
    metrics: [
      { label: 'Mobile', value: 'Flutter / Dart' },
      { label: 'Backend', value: 'Laravel + FastAPI' },
      { label: 'Event', value: 'KMIPN VIII' },
    ],
    tags: ['Flutter', 'Laravel', 'FastAPI', 'Gemini AI'],
    accentColor: '#1E513D',
    surfaceTheme: 'forest',
    imageUrl: '/projects/padi-smart-farming.jpg',
  },
  {
    id: 'p-7',
    slug: 'mataceria',
    title: 'MataCeria',
    category: 'AI Eye-Health Backend (FastAPI · Docker)',
    location: 'Indonesia',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/MataCeria',
    summary:
      'Smart eye-health & early myopia detection backend built with FastAPI, Docker, MobileNetV2 computer vision, and a grounded RAG chatbot.',
    caseFileNumber: 'FILE 07',
    client: 'MataCeria V2',
    problem:
      'Eye-health screening assistants require dependable API performance, reproducible ML containers, and grounded non-hallucinating guidance.',
    fix: 'Implemented a containerized FastAPI V2 backend with CI workflows, MobileNetV2 image detection, and a Retrieval-Augmented Generation assistant.',
    outcome:
      'Clean, deployable AI backend demonstrating micro-instance scaling mindset and CI hygiene.',
    metrics: [
      { label: 'Backend', value: 'FastAPI + Docker' },
      { label: 'Vision ML', value: 'MobileNetV2' },
      { label: 'Assistant', value: 'RAG Chatbot' },
    ],
    tags: ['FastAPI', 'Docker', 'MobileNetV2', 'RAG'],
    accentColor: '#EE5A43',
    surfaceTheme: 'noir',
  },
  {
    id: 'p-8',
    slug: 'sera-caliber-2026',
    title: 'SERA',
    category: 'CALIBER 2026 · Industrial AI Dashboard',
    location: 'Hackathon',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/SERA-Hackathon-CALIBER-2026',
    summary:
      'System for Equipment Reliability Assessment — industrial-grade manufacturing dashboard engineered for CALIBER 2026 Case 2.',
    caseFileNumber: 'FILE 08',
    client: 'CALIBER 2026 — Intelligent Manufacturing',
    problem:
      'Manufacturing teams needed unified telemetry to detect anomalies, investigate root causes, and prioritize maintenance faster.',
    fix: 'Engineered a Python/FastAPI analytics backend paired with a React + Tailwind unified dashboard.',
    outcome:
      'Structured Detect → Investigate → Decide workflow ready for plant reliability engineers.',
    metrics: [
      { label: 'Stack', value: 'FastAPI + React' },
      { label: 'Case', value: 'CALIBER 2026' },
      { label: 'Domain', value: 'Reliability' },
    ],
    tags: ['Python', 'FastAPI', 'React', 'Dashboard'],
    accentColor: '#D49854',
    surfaceTheme: 'slate',
    imageUrl: '/projects/sera-logo.png',
  },
  {
    id: 'p-9',
    slug: 'teman-daftar',
    title: 'TEMAN DAFTAR',
    category: 'MARTECH Hack@thon 2026 · Sinarmas',
    location: 'Jakarta / Remote',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/Martech-Hackathon',
    summary:
      'Adaptive Onboarding Recovery Intelligence built for PT Sinarmas Sekuritas / SimInvest × 1ENGAGE | Meta with WhatsApp Cloud sandbox simulation.',
    caseFileNumber: 'FILE 09',
    client: 'SimInvest × 1ENGAGE | Meta',
    problem:
      'High drop-off rates during investment account onboarding leave qualified leads stalled mid-funnel.',
    fix: 'Built an adaptive TypeScript recovery engine with an end-to-end WhatsApp Business Cloud API sandbox simulator.',
    outcome:
      'Transparent, honest prototype demonstrating automated conversational onboarding recovery.',
    metrics: [
      { label: 'Event', value: 'MARTECH 2026' },
      { label: 'Channel', value: 'WA Cloud API' },
      { label: 'Stack', value: 'TypeScript' },
    ],
    tags: ['TypeScript', 'Martech', 'WhatsApp API'],
    accentColor: '#B1261A',
    surfaceTheme: 'crimson',
    imageUrl: '/projects/teman-daftar.jpg',
  },
  {
    id: 'p-10',
    slug: 'dvds-zone',
    title: 'DVDs Zone',
    category: 'Full-Stack E-Commerce · Supabase & Stripe',
    location: 'United Kingdom',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://azrayandvds.vercel.app',
    summary:
      'Physical media storefront (DVD, Blu-ray, 4K UHD) with React 19, TypeScript, Supabase, Stripe Hosted Checkout, PayPal, and automated BI emails.',
    caseFileNumber: 'FILE 10',
    client: 'DVDs Zone UK',
    problem:
      'Specialty collectors needed real-time stock accuracy, dual payment gateways, and automated order/business reporting.',
    fix: 'Built with React 19, Supabase database/auth, Stripe & PayPal checkout, isolated transactional receipts, and a customer account portal.',
    outcome:
      'Production-ready international e-commerce architecture deployed live on Vercel.',
    metrics: [
      { label: 'Database', value: 'Supabase' },
      { label: 'Payments', value: 'Stripe + PayPal' },
      { label: 'UI', value: 'React 19 + TS' },
    ],
    tags: ['React 19', 'Supabase', 'Stripe', 'E-Commerce'],
    accentColor: '#E0A04E',
    surfaceTheme: 'noir',
    imageUrl: '/projects/dvds-hero.jpg',
  },
  {
    id: 'p-11',
    slug: 'simpad-sekolah',
    title: 'SIMPAD',
    category: 'School Attendance & Alumni System',
    location: 'Indonesia',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/Sistem-Presensi-Alumni-Digital-Sekolah',
    summary:
      'Real-time manual & QR attendance, digital alumni portal, teacher check-in, FCM push notifications, and dual-mode WhatsApp Gateway.',
    caseFileNumber: 'FILE 11',
    client: 'Open Source School System',
    problem:
      'Paper attendance sheets and disconnected alumni records slowed school administration and parent communication.',
    fix: 'Engineered with Laravel 11/12, Filament v3 admin panel, MySQL 8.0, Firebase push alerts, and dual-mode WhatsApp integration.',
    outcome:
      'Complete operational school platform with clean Filament dashboard and extensive setup docs.',
    metrics: [
      { label: 'Stack', value: 'Laravel + Filament' },
      { label: 'DB', value: 'MySQL 8.0' },
      { label: 'Alerts', value: 'FCM + WhatsApp' },
    ],
    tags: ['Laravel', 'Filament v3', 'MySQL', 'QR'],
    accentColor: '#8A1412',
    surfaceTheme: 'cream',
    imageUrl: '/projects/simpad-sekolah.png',
  },
  {
    id: 'p-12',
    slug: 'bumdes-cpo-archive',
    title: 'BUMDES & CPO Sport',
    category: 'Marketplace & Sports Booking Systems',
    location: 'Indramayu, ID',
    year: '2025',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/WEB_BUMDES_Compro-Ecommerce',
    summary:
      'Operational village-enterprise marketplace & company profile (BUMDES Madusari) alongside CPO Sport badminton court booking web app.',
    caseFileNumber: 'FILE 12',
    client: 'BUMDES Madusari & CPO Sport',
    problem:
      'Local enterprises and badminton venues managed inventory, profiles, and court bookings through disconnected spreadsheets and chats.',
    fix: 'Built dedicated web apps centralizing BUMDES product/finance management and CPO Sport online court scheduling.',
    outcome:
      'Practical digitalization directly supporting local operations in Indramayu.',
    metrics: [
      { label: 'Repos', value: '2 Web Systems' },
      { label: 'Domain', value: 'Local Ops' },
      { label: 'Stack', value: 'PHP / JS / SQL' },
    ],
    tags: ['Marketplace', 'Booking', 'PHP', 'JavaScript'],
    accentColor: '#D49854',
    surfaceTheme: 'forest',
    imageUrl: '/projects/cpo-sport-home.png',
  },
  {
    id: 'p-13',
    slug: 'magma-esdm-hack',
    title: 'MAGMA API Hack',
    category: 'Kementerian ESDM Hackathon · Nuxt',
    location: 'National Hackathon',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/Hackathon-Kementrian-ESDM',
    summary:
      'Geological disaster monitoring & public intelligence web app built for MAGMA Indonesia API Hack 2026 (Kementerian ESDM — Youth Innovator Award).',
    caseFileNumber: 'FILE 13',
    client: 'Kementerian ESDM — PVMBG',
    problem:
      'Public users needed clearer, faster visualization of real-time volcanic and geological hazard reports from MAGMA Indonesia APIs.',
    fix: 'Built a responsive Nuxt + TypeScript web interface consuming official geological hazard feeds for rapid status exploration.',
    outcome:
      'Earned the Youth Innovator recognition at MAGMA Indonesia API Hack 2026 (Cert ID: 10.Stf/GL.06/BGV/2026).',
    metrics: [
      { label: 'Award', value: 'Youth Innovator' },
      { label: 'Framework', value: 'Nuxt + TS' },
      { label: 'Organizer', value: 'ESDM RI' },
    ],
    tags: ['Nuxt', 'TypeScript', 'ESDM', 'Hackathon'],
    accentColor: '#EE5A43',
    surfaceTheme: 'crimson',
  },
  {
    id: 'p-14',
    slug: 'seed-ai-itb',
    title: 'Seed AI',
    category: 'Hackathon ITB · Smart Disease Detection',
    location: 'Bandung, ID',
    year: '2026',
    status: 'live',
    featured: true,
    url: 'https://github.com/faiz-jihad/hackathonITB',
    summary:
      'Smart Early Evaluation & Disease Detection platform built for Hackathon ITB (1★), combining computer vision diagnostics with a clean backend core.',
    caseFileNumber: 'FILE 14',
    client: 'Hackathon ITB (1★)',
    problem:
      'Early crop and agricultural disease outbreaks are frequently missed without accessible image-based diagnostic tools.',
    fix: 'Engineered a Python AI evaluation backend paired with structured web interfaces for rapid field upload and detection feedback.',
    outcome:
      'Shipped end-to-end hackathon repository with brand identity, backend core, and detection pipeline.',
    metrics: [
      { label: 'Event', value: 'Hackathon ITB' },
      { label: 'Language', value: 'Python' },
      { label: 'Stars', value: '1 ★' },
    ],
    tags: ['Python', 'AI Vision', 'Hackathon ITB'],
    accentColor: '#1E513D',
    surfaceTheme: 'forest',
    imageUrl: '/projects/seed-ai-itb.jpg',
  },
  {
    id: 'p-15',
    slug: 'web-panti-al-idris',
    title: 'Panti Al-Idris',
    category: 'Social Foundation Web Portal · Laravel',
    location: 'Yogyakarta, ID',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/Web-Panti-Jogjakarta',
    summary:
      'Official digital profile, programs, and donation trust portal for Panti Al-Idris built with Laravel Blade templates.',
    caseFileNumber: 'FILE 15',
    client: 'Panti Al-Idris — Yogyakarta',
    problem:
      'Donors and community supporters needed a transparent, trustworthy online home to view foundation programs, activities, and contact channels.',
    fix: 'Developed a clean Laravel Blade web portal highlighting foundation identity, care programs, and streamlined donor outreach.',
    outcome:
      'Strengthened digital trust and discoverability for Panti Al-Idris.',
    metrics: [
      { label: 'Stack', value: 'Laravel + Blade' },
      { label: 'Domain', value: 'Non-Profit' },
      { label: 'Focus', value: 'Trust & UX' },
    ],
    tags: ['Laravel', 'Blade', 'Non-Profit'],
    accentColor: '#D49854',
    surfaceTheme: 'cream',
    imageUrl: '/logos/panti-al-idris.jpg',
  },
  {
    id: 'p-16',
    slug: 'ai-agentku',
    title: 'AI-Agentku (JARVIS)',
    category: 'Academic Research AI Agent · Gemini',
    location: 'Indonesia',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/AI-agentku',
    summary:
      'JARVIS + ResearchGPT — intelligent student AI assistant powered by Python 3.9+ and Google Gemini for deep academic research workflows (1★).',
    caseFileNumber: 'FILE 16',
    client: 'Open Source AI Tool (1★)',
    problem:
      'University students spend hours switching between search tabs, PDFs, and notes when synthesizing academic literature.',
    fix: 'Built a Python agentic research assistant powered by Gemini AI capable of structured summarization and deep academic Q&A.',
    outcome:
      'Published open-source on GitHub earning community star recognition.',
    metrics: [
      { label: 'Model', value: 'Gemini AI' },
      { label: 'Stack', value: 'Python 3.9+' },
      { label: 'Type', value: 'AI Agent' },
    ],
    tags: ['Python', 'Gemini AI', 'AI Agent', 'Research'],
    accentColor: '#E0A04E',
    surfaceTheme: 'slate',
  },
  {
    id: 'p-17',
    slug: 'mataceria-refraksi',
    title: 'MataCeria Refraction',
    category: 'Telemedicine & Refraction Backend',
    location: 'Indonesia',
    year: '2026',
    status: 'live',
    featured: false,
    url: 'https://github.com/faiz-jihad/Backend-Refraksi',
    summary:
      'Production-ready Laravel 11 & React 18 backend for refraction analytics, telemedicine services, mobile API integration, and custom dashboarding.',
    caseFileNumber: 'FILE 17',
    client: 'MataCeria Health Ecosystem',
    problem:
      'Optometry clinics and mobile patients lacked a unified API backend linking refraction analytics with telemedicine consultations.',
    fix: 'Architected a Laravel 11 REST backend paired with a React 18 + Vite 5 dashboard for analytics, records, and mobile client syncing.',
    outcome:
      'Extends the MataCeria ecosystem with a clean, scalable clinical backend.',
    metrics: [
      { label: 'Backend', value: 'Laravel 11' },
      { label: 'Dashboard', value: 'React 18 + Vite' },
      { label: 'Domain', value: 'Telemedicine' },
    ],
    tags: ['Laravel 11', 'React 18', 'Telemedicine', 'API'],
    accentColor: '#B1261A',
    surfaceTheme: 'noir',
  },
  {
    id: 'p-18',
    slug: 'database-warriors-quiz',
    title: 'Database Warriors v9',
    category: 'Realtime Multiplayer Quiz · Firebase',
    location: 'Live on Vercel',
    year: '2025',
    status: 'live',
    featured: false,
    url: 'https://gamequiz-live-server.vercel.app',
    summary:
      'Real-time multiplayer database quiz game with a cyberpunk UI, Firebase Realtime Database sync, anti-cheat guardrails, power-ups, and admin panel.',
    caseFileNumber: 'FILE 18',
    client: 'Live Classroom Game',
    problem:
      'Database exams and review sessions felt dry without interactive real-time competition and tab-switch anti-cheat controls.',
    fix: 'Built a real-time multiplayer HTML/Tailwind/Firebase app featuring live leaderboards, power-ups, anti-cheat detection, and host controls.',
    outcome:
      'Deployed live on Vercel for instant browser-based multiplayer sessions.',
    metrics: [
      { label: 'Realtime', value: 'Firebase RTDB' },
      { label: 'UI', value: 'Tailwind CSS' },
      { label: 'Deploy', value: 'Vercel Live' },
    ],
    tags: ['Firebase', 'Realtime', 'Tailwind', 'Live'],
    accentColor: '#EE5A43',
    surfaceTheme: 'noir',
    imageUrl: '/projects/database-warriors.png',
  },
];

export const SERVICES_MENU = [
  {
    num: '01',
    name: 'Backend APIs',
    tagline: 'Clean Endpoints. Zero Guesswork.',
    price: 'FastAPI · Laravel',
    desc: 'Structured REST API design, authentication, MySQL/PostgreSQL modeling, testing, and debugging for real operational applications.',
    em: 'Engineered to stay predictable when traffic wakes up.',
    theme: '#8A1412',
    glyph: 'API',
  },
  {
    num: '02',
    name: 'AI & ML Systems',
    tagline: 'Models That Actually Ship.',
    price: 'R-GCN · MobileNetV2 · RAG',
    desc: 'Computer-vision inference, graph neural networks (AURA-JKN), and grounded Retrieval-Augmented Generation chatbots wired into live APIs.',
    em: 'Practical AI integrated with disciplined software engineering.',
    theme: '#143A2C',
    glyph: 'AI',
  },
  {
    num: '03',
    name: 'Docker & Deploy',
    tagline: 'Works On Every Machine.',
    price: 'Docker · CI · Vercel',
    desc: 'Containerized development and deployment environments plus clean Vercel/GitHub Actions pipelines across Python, Node, and PHP stacks.',
    em: 'No more “it ran on my laptop” at release hour.',
    theme: '#14232E',
    glyph: 'OPS',
  },
  {
    num: '04',
    name: 'Full-Stack Web',
    tagline: 'Real Operations, Online.',
    price: 'React 19 · Next.js 14',
    desc: 'E-commerce storefronts (DVDs Zone), SEO/GEO property sites (Kost H Royani), 3D portals (BSQ ALL-FIVE), and booking/marketplace systems.',
    em: 'Editorial craft paired with fast mobile performance.',
    theme: '#3B281B',
    glyph: 'WEB',
  },
  {
    num: '05',
    name: 'Mobile & Realtime',
    tagline: 'Cross-Platform Ready.',
    price: 'Flutter · Reverb · FCM',
    desc: 'Farmer- and clinic-facing Flutter apps (P.A.D.I., RETIVA) synced to real-time backends, push alerts, and WhatsApp gateways.',
    em: 'Built for people holding a phone in the field.',
    theme: '#6E1410',
    glyph: 'APP',
  },
  {
    num: '06',
    name: 'Tech Community',
    tagline: 'Build With the Campus.',
    price: 'GSA 2026 · GDG',
    desc: 'Workshops, campus developer advocacy, and visual media branding shaped through Google Student Ambassador 2026, GDG, and Forum OSIS Jawa Barat.',
    em: 'Good engineers document, share, and lift the room.',
    theme: '#1D2926',
    glyph: 'GDG',
  },
];

export const DICTIONARY_ENTRIES = [
  {
    term: '47 Public Repositories',
    pron: '/github.com/faiz-jihad/',
    def: 'Spanning FastAPI, Laravel, Flutter, Next.js 14, React 19, PyTorch Geometric, Docker, and real production Vercel deployments.',
  },
  {
    term: 'Google Student Ambassador',
    pron: '/ˈɡuː.ɡəl æmˈbæs.ə.dər/',
    def: 'Official 2026 representative certified by Google Indonesia for Politeknik Negeri Indramayu — bridging campus talent and modern technology.',
  },
  {
    term: 'IPK 3.86',
    pron: '/ˌaɪ.piːˈkeɪ 3.86/',
    def: 'Consistent academic record across four semesters of D-III Teknik Informatika at Politeknik Negeri Indramayu.',
  },
  {
    term: 'Multi-Hackathon Builder',
    pron: '/BPJS · UGM · KMIPN · ITB/',
    def: 'Shipped AURA-JKN (BPJS), RETIVA (Joints UGM), P.A.D.I. (KMIPN VIII), SERA (CALIBER), TEMAN DAFTAR (Martech), and Seed AI (ITB).',
  },
];

export const SHELF_CHAPTERS = [
  {
    id: 'ch-1',
    num: 'I',
    title: 'Education',
    eyebrow: 'Politeknik Negeri Indramayu',
    summary: 'D-III Teknik Informatika with a strong 3.86 GPA record and 47 public GitHub repositories.',
    detail: 'Grounded in software engineering, database architecture, enterprise systems, and applied AI.',
    tone: '#8A1412',
  },
  {
    id: 'ch-2',
    num: 'II',
    title: 'Industry',
    eyebrow: 'IT Solution Yogyakarta',
    summary: 'Backend Developer Intern (Jul – Nov 2026) building and maintaining real production FastAPI services.',
    detail: 'REST API design, database handling, system integration, testing, debugging, and Docker deployment.',
    tone: '#143A2C',
  },
  {
    id: 'ch-3',
    num: 'III',
    title: 'Hackathons',
    eyebrow: 'National AI & Full-Stack Builds',
    summary: 'AURA-JKN, RETIVA, P.A.D.I., SERA, TEMAN DAFTAR, and Seed AI built across 2026.',
    detail: 'Combining Clean Architecture, graph neural networks, computer vision, and grounded LLM copilots.',
    tone: '#14232E',
  },
  {
    id: 'ch-4',
    num: 'IV',
    title: 'Leadership',
    eyebrow: 'Google Indonesia & West Java',
    summary: 'Google Student Ambassador 2026, GDG Polindra member, and former Head of Media Branding at Forum OSIS Jawa Barat.',
    detail: 'Combining technical depth with clear communication and community execution.',
    tone: '#3D1E13',
  },
];

export const REASONS_TO_CLOSE = [
  {
    no: '01',
    title: '47 Repos. Not Just Slides.',
    text: 'Working codebases spanning FastAPI, Laravel, Next.js 14, React 19, Flutter, Docker, and live Vercel deployments.',
  },
  {
    no: '02',
    title: 'AI Beyond Notebooks.',
    text: 'Graph anti-fraud (AURA-JKN), retinopathy screening (RETIVA), MobileNetV2 & RAG (MataCeria) shipped behind real APIs.',
  },
  {
    no: '03',
    title: 'Real Local Impact.',
    text: 'From Kost H Royani and DVDs Zone to BUMDES Madusari, SIMPAD, and CPO Sport booking systems.',
  },
  {
    no: '04',
    title: 'Proven Team Rhythm.',
    text: 'Backend Developer Intern experience at IT Solution Yogyakarta shipping real services with mentors.',
  },
  {
    no: '05',
    title: 'Certified Leadership.',
    text: 'Google Student Ambassador 2026, IPK 3.86, and former Head of Media Branding at Forum OSIS Jawa Barat.',
  },
];

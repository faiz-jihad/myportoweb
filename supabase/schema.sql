-- =====================================================================
-- FAIZ JIHAD AL BAIHAQI PORTFOLIO — SUPABASE SCHEMA, RLS & SEED DATA
-- Synced with https://github.com/faiz-jihad (12 flagship projects)
-- Run in: Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null default 'Digital Project',
  location text not null default 'Indonesia',
  year text not null default '2026',
  status text not null default 'live' check (status in ('live', 'soon', 'redacted')),
  featured boolean not null default false,
  url text not null default '',
  summary text not null default '',
  case_file_number text not null default 'FILE 01',
  client text not null default '',
  problem text not null default '',
  fix text not null default '',
  outcome text not null default '',
  metrics jsonb not null default '[]'::jsonb,
  tags text[] not null default '{}',
  accent_color text not null default '#EE5A43',
  surface_theme text not null default 'noir' check (surface_theme in ('noir', 'cream', 'crimson', 'forest', 'slate')),
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_sort_order on public.projects (sort_order asc, created_at desc);
create index if not exists idx_projects_status on public.projects (status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row
  execute function public.set_updated_at();

alter table public.projects enable row level security;

drop policy if exists "Public can read projects" on public.projects;
create policy "Public can read projects"
  on public.projects for select to anon, authenticated using (true);

drop policy if exists "Authenticated admins can insert projects" on public.projects;
create policy "Authenticated admins can insert projects"
  on public.projects for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Authenticated admins can update projects" on public.projects;
create policy "Authenticated admins can update projects"
  on public.projects for update to authenticated
  using ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Authenticated admins can delete projects" on public.projects;
create policy "Authenticated admins can delete projects"
  on public.projects for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set
  file_size_limit = 5242880,
  allowed_mime_types = array['image/png','image/jpeg','image/webp'];

drop policy if exists "Public can view project images" on storage.objects;
create policy "Public can view project images"
  on storage.objects for select to anon, authenticated using (bucket_id = 'project-images');

drop policy if exists "Authenticated admins can upload project images" on storage.objects;
create policy "Authenticated admins can upload project images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'project-images' and (auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Authenticated admins can update project images" on storage.objects;
create policy "Authenticated admins can update project images"
  on storage.objects for update to authenticated
  using (bucket_id = 'project-images' and (auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Authenticated admins can delete project images" on storage.objects;
create policy "Authenticated admins can delete project images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'project-images' and (auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

insert into public.projects (
  slug, title, category, location, year, status, featured, url,
  summary, case_file_number, client, problem, fix, outcome,
  metrics, tags, accent_color, surface_theme, image_url, sort_order
) values
(
  'kost-h-royani', 'Kost H Royani', 'Property Website · SEO / GEO / AEO', 'Indramayu, ID', '2026', 'live', true,
  'https://kost-hroyani.vercel.app',
  'Editorial property website for Kost H Royani (Jatibarang, Indramayu) built with React 19, Vite 8 & Tailwind v4 with full SEO, GEO & AEO optimization.',
  'FILE 01', 'Kost H Royani — Indramayu',
  'Prospective tenants searching Google or AI answer engines needed clear room tours, facilities, pricing, and instant WhatsApp booking on mobile.',
  'Designed a warm editorial landing site using React 19, Vite 8, and Tailwind CSS v4 with bilingual toggle, room showcase, and structured SEO/GEO/AEO metadata.',
  'Live in production with fast mobile load times and direct WhatsApp inquiry conversion.',
  '[{"label":"Frontend","value":"React 19 + Vite"},{"label":"Search","value":"SEO / GEO / AEO"},{"label":"Deploy","value":"Vercel Live"}]'::jsonb,
  array['React 19','Tailwind v4','SEO','Live'], '#D49854', 'cream', '/projects/kost-hroyani.png', 0
),
(
  'bsq-all-five', 'BSQ ALL-FIVE', '3D Franchise Sports Portal', 'Cirebon, ID', '2026', 'live', true,
  'https://web-basketball-team.vercel.app',
  'Cinematic basketball franchise web portal featuring an interactive draggable 3D basketball showcase, roster, matches, tickets, and shop.',
  'FILE 02', 'BSQ ALL-FIVE — Al Hikmah Cirebon',
  'A competitive basketball team wanted a standout digital home beyond static social posts—complete with roster, schedule, ticketing, and merch.',
  'Engineered a dark cinematic TypeScript portal with interactive 3D basketball controls, fluid micro-animations, admin controls, and modular franchise pages.',
  'Deployed live on Vercel delivering an energetic, athlete-first showcase.',
  '[{"label":"Language","value":"TypeScript"},{"label":"Visual","value":"3D Interactive"},{"label":"Deploy","value":"Vercel Live"}]'::jsonb,
  array['TypeScript','3D Web','Sports','Live'], '#EE5A43', 'noir', '/projects/basketball-team.png', 1
),
(
  'web-cexpo-26', 'Campus Expo 2026', 'Event Portal & Registration', 'Cirebon, ID', '2026', 'live', true,
  'https://webcexpo26.vercel.app',
  'Official landing page and event information portal for Campus Expo 2026 (ILMA Al-Hikmah Cirebon) with countdown, speakers, rundown, and registration.',
  'FILE 03', 'ILMA Al-Hikmah Cirebon',
  'Students needed one reliable portal for speakers, schedules, divisions, partners, and registration ahead of Campus Expo 2026.',
  'Built a crisp, responsive event portal with live countdown timer, speaker showcase, partner strip, and direct registration CTA.',
  'Deployed cleanly on Vercel and GitHub Pages for fast access across student phones.',
  '[{"label":"Event","value":"CEXPO 2026"},{"label":"Stack","value":"HTML / CSS / JS"},{"label":"Deploy","value":"Vercel Live"}]'::jsonb,
  array['Event Portal','Frontend','Live'], '#E0A04E', 'slate', '/projects/webcexpo26.png', 2
),
(
  'aura-jkn', 'AURA-JKN', 'BPJS Healthkathon 2026 · Graph AI', 'National Hackathon', '2026', 'live', true,
  'https://github.com/faiz-jihad/Healthkathon-BPJS-KESEHATAN',
  'Autonomous relational anti-fraud system detecting phantom & repeat billing using Hetero R-GCN / GraphSAGE, XAI, and an LLM Audit Copilot.',
  'FILE 04', 'BPJS Kesehatan — Healthkathon 2026',
  'Healthcare claim audits miss coordinated phantom billing and repeat billing patterns when evaluating claims in isolation.',
  'Built a hybrid ML + LLM decision-support platform combining PyTorch Geometric heterogeneous graph networks with FastAPI, Next.js 14, and PostgreSQL.',
  'Delivers explainable risk scores and audit-ready copilot narratives for healthcare investigators.',
  '[{"label":"AI Engine","value":"R-GCN + LLM"},{"label":"Backend","value":"FastAPI + PG"},{"label":"Frontend","value":"Next.js 14"}]'::jsonb,
  array['PyTorch','FastAPI','Next.js','Hackathon'], '#1E513D', 'forest', '/projects/aura-jkn.png', 3
),
(
  'retiva-ugm', 'RETIVA', 'Joints UGM Hackathon · Health AI', 'Yogyakarta, ID', '2026', 'live', true,
  'https://github.com/faiz-jihad/Hackathon-Joint-UGM',
  'National diabetic retinopathy screening platform built with Clean Architecture across Next.js 14, Flutter mobile app, and dedicated AI service.',
  'FILE 05', 'Hackathon Joint UGM (2★)',
  'Early diabetic retinopathy screening is bottlenecked by specialist availability across regional clinics.',
  'Architected a multi-platform screening system pairing a Next.js 14 web core, Flutter 3.x Android app, Prisma database layer, and AI inference service.',
  'Earned 2 stars on GitHub with full architecture docs, security compliance notes, and automated test reports.',
  '[{"label":"Pattern","value":"Clean Arch"},{"label":"Clients","value":"Web + Flutter"},{"label":"Domain","value":"Retina AI"}]'::jsonb,
  array['Next.js 14','Flutter','Prisma','AI'], '#B1261A', 'crimson', '/projects/retiva-ugm.png', 4
),
(
  'padi-smart-farming', 'P.A.D.I.', 'KMIPN VIII 2026 · Smart Farming', 'Polindra · National', '2026', 'live', true,
  'https://github.com/faiz-jihad/padi-smart-farming',
  'Predictive Agriculture & Disease Intelligence platform for rice farmers: AI/RAG disease detection, AWD irrigation monitoring, and harvest marketplace.',
  'FILE 06', 'KMIPN VIII 2026 — Team Fantastic',
  'Rice farmers face yield losses from late disease detection, imprecise fertilizer dosing, and fragmented harvest sales.',
  'Unified Flutter mobile app, Laravel + Reverb real-time backend, FastAPI AI service, Gemini integration, and MySQL into one farmer-first ecosystem.',
  'Comprehensive agritech decision-support suite spanning pre-planting prediction through post-harvest commerce.',
  '[{"label":"Mobile","value":"Flutter / Dart"},{"label":"Backend","value":"Laravel + FastAPI"},{"label":"Event","value":"KMIPN VIII"}]'::jsonb,
  array['Flutter','Laravel','FastAPI','Gemini AI'], '#1E513D', 'forest', '/projects/padi-smart-farming.jpg', 5
),
(
  'mataceria', 'MataCeria', 'AI Eye-Health Backend (FastAPI · Docker)', 'Indonesia', '2026', 'live', true,
  'https://github.com/faiz-jihad/MataCeria',
  'Smart eye-health & early myopia detection backend built with FastAPI, Docker, MobileNetV2 computer vision, and a grounded RAG chatbot.',
  'FILE 07', 'MataCeria V2',
  'Eye-health screening assistants require dependable API performance, reproducible ML containers, and grounded non-hallucinating guidance.',
  'Implemented a containerized FastAPI V2 backend with CI workflows, MobileNetV2 image detection, and a Retrieval-Augmented Generation assistant.',
  'Clean, deployable AI backend demonstrating micro-instance scaling mindset and CI hygiene.',
  '[{"label":"Backend","value":"FastAPI + Docker"},{"label":"Vision ML","value":"MobileNetV2"},{"label":"Assistant","value":"RAG Chatbot"}]'::jsonb,
  array['FastAPI','Docker','MobileNetV2','RAG'], '#EE5A43', 'noir', null, 6
),
(
  'sera-caliber-2026', 'SERA', 'CALIBER 2026 · Industrial AI Dashboard', 'Hackathon', '2026', 'live', false,
  'https://github.com/faiz-jihad/SERA-Hackathon-CALIBER-2026',
  'System for Equipment Reliability Assessment — industrial-grade manufacturing dashboard engineered for CALIBER 2026 Case 2.',
  'FILE 08', 'CALIBER 2026 — Intelligent Manufacturing',
  'Manufacturing teams needed unified telemetry to detect anomalies, investigate root causes, and prioritize maintenance faster.',
  'Engineered a Python/FastAPI analytics backend paired with a React + Tailwind unified dashboard.',
  'Structured Detect → Investigate → Decide workflow ready for plant reliability engineers.',
  '[{"label":"Stack","value":"FastAPI + React"},{"label":"Case","value":"CALIBER 2026"},{"label":"Domain","value":"Reliability"}]'::jsonb,
  array['Python','FastAPI','React','Dashboard'], '#D49854', 'slate', '/projects/sera-logo.png', 7
),
(
  'teman-daftar', 'TEMAN DAFTAR', 'MARTECH Hack@thon 2026 · Sinarmas', 'Jakarta / Remote', '2026', 'live', false,
  'https://github.com/faiz-jihad/Martech-Hackathon',
  'Adaptive Onboarding Recovery Intelligence built for PT Sinarmas Sekuritas / SimInvest × 1ENGAGE | Meta with WhatsApp Cloud sandbox simulation.',
  'FILE 09', 'SimInvest × 1ENGAGE | Meta',
  'High drop-off rates during investment account onboarding leave qualified leads stalled mid-funnel.',
  'Built an adaptive TypeScript recovery engine with an end-to-end WhatsApp Business Cloud API sandbox simulator.',
  'Transparent, honest prototype demonstrating automated conversational onboarding recovery.',
  '[{"label":"Event","value":"MARTECH 2026"},{"label":"Channel","value":"WA Cloud API"},{"label":"Stack","value":"TypeScript"}]'::jsonb,
  array['TypeScript','Martech','WhatsApp API'], '#B1261A', 'crimson', '/projects/teman-daftar.jpg', 8
),
(
  'dvds-zone', 'DVDs Zone', 'Full-Stack E-Commerce · Supabase & Stripe', 'United Kingdom', '2026', 'live', false,
  'https://azrayandvds.vercel.app',
  'Physical media storefront (DVD, Blu-ray, 4K UHD) with React 19, TypeScript, Supabase, Stripe Hosted Checkout, PayPal, and automated BI emails.',
  'FILE 10', 'DVDs Zone UK',
  'Specialty collectors needed real-time stock accuracy, dual payment gateways, and automated order/business reporting.',
  'Built with React 19, Supabase database/auth, Stripe & PayPal checkout, isolated transactional receipts, and a customer account portal.',
  'Production-ready international e-commerce architecture deployed live on Vercel.',
  '[{"label":"Database","value":"Supabase"},{"label":"Payments","value":"Stripe + PayPal"},{"label":"UI","value":"React 19 + TS"}]'::jsonb,
  array['React 19','Supabase','Stripe','E-Commerce'], '#E0A04E', 'noir', '/projects/dvds-hero.jpg', 9
),
(
  'simpad-sekolah', 'SIMPAD', 'School Attendance & Alumni System', 'Indonesia', '2026', 'live', false,
  'https://github.com/faiz-jihad/Sistem-Presensi-Alumni-Digital-Sekolah',
  'Real-time manual & QR attendance, digital alumni portal, teacher check-in, FCM push notifications, and dual-mode WhatsApp Gateway.',
  'FILE 11', 'Open Source School System',
  'Paper attendance sheets and disconnected alumni records slowed school administration and parent communication.',
  'Engineered with Laravel 11/12, Filament v3 admin panel, MySQL 8.0, Firebase push alerts, and dual-mode WhatsApp integration.',
  'Complete operational school platform with clean Filament dashboard and extensive setup docs.',
  '[{"label":"Stack","value":"Laravel + Filament"},{"label":"DB","value":"MySQL 8.0"},{"label":"Alerts","value":"FCM + WhatsApp"}]'::jsonb,
  array['Laravel','Filament v3','MySQL','QR'], '#8A1412', 'cream', '/projects/simpad-sekolah.png', 10
),
(
  'bumdes-cpo-archive', 'BUMDES & CPO Sport', 'Marketplace & Sports Booking Systems', 'Indramayu, ID', '2025', 'live', false,
  'https://github.com/faiz-jihad/WEB_BUMDES_Compro-Ecommerce',
  'Operational village-enterprise marketplace & company profile (BUMDES Madusari) alongside CPO Sport badminton court booking web app.',
  'FILE 12', 'BUMDES Madusari & CPO Sport',
  'Local enterprises and badminton venues managed inventory, profiles, and court bookings through disconnected spreadsheets and chats.',
  'Built dedicated web apps centralizing BUMDES product/finance management and CPO Sport online court scheduling.',
  'Practical digitalization directly supporting local operations in Indramayu.',
  '[{"label":"Repos","value":"2 Web Systems"},{"label":"Domain","value":"Local Ops"},{"label":"Stack","value":"PHP / JS / SQL"}]'::jsonb,
  array['Marketplace','Booking','PHP','JavaScript'], '#D49854', 'forest', '/projects/cpo-sport-home.png', 11
),
(
  'magma-esdm-hack', 'MAGMA API Hack', 'Kementerian ESDM Hackathon · Nuxt', 'National Hackathon', '2026', 'live', true,
  'https://github.com/faiz-jihad/Hackathon-Kementrian-ESDM',
  'Geological disaster monitoring & public intelligence web app built for MAGMA Indonesia API Hack 2026 (Kementerian ESDM — Youth Innovator Award).',
  'FILE 13', 'Kementerian ESDM — PVMBG',
  'Public users needed clearer, faster visualization of real-time volcanic and geological hazard reports from MAGMA Indonesia APIs.',
  'Built a responsive Nuxt + TypeScript web interface consuming official geological hazard feeds for rapid status exploration.',
  'Earned the Youth Innovator recognition at MAGMA Indonesia API Hack 2026 (Cert ID: 10.Stf/GL.06/BGV/2026).',
  '[{"label":"Award","value":"Youth Innovator"},{"label":"Framework","value":"Nuxt + TS"},{"label":"Organizer","value":"ESDM RI"}]'::jsonb,
  array['Nuxt','TypeScript','ESDM','Hackathon'], '#EE5A43', 'crimson', null, 12
),
(
  'seed-ai-itb', 'Seed AI', 'Hackathon ITB · Smart Disease Detection', 'Bandung, ID', '2026', 'live', true,
  'https://github.com/faiz-jihad/hackathonITB',
  'Smart Early Evaluation & Disease Detection platform built for Hackathon ITB (1★), combining computer vision diagnostics with a clean backend core.',
  'FILE 14', 'Hackathon ITB (1★)',
  'Early crop and agricultural disease outbreaks are frequently missed without accessible image-based diagnostic tools.',
  'Engineered a Python AI evaluation backend paired with structured web interfaces for rapid field upload and detection feedback.',
  'Shipped end-to-end hackathon repository with brand identity, backend core, and detection pipeline.',
  '[{"label":"Event","value":"Hackathon ITB"},{"label":"Language","value":"Python"},{"label":"Stars","value":"1 ★"}]'::jsonb,
  array['Python','AI Vision','Hackathon ITB'], '#1E513D', 'forest', '/projects/seed-ai-itb.jpg', 13
),
(
  'web-panti-al-idris', 'Panti Al-Idris', 'Social Foundation Web Portal · Laravel', 'Yogyakarta, ID', '2026', 'live', false,
  'https://github.com/faiz-jihad/Web-Panti-Jogjakarta',
  'Official digital profile, programs, and donation trust portal for Panti Al-Idris built with Laravel Blade templates.',
  'FILE 15', 'Panti Al-Idris — Yogyakarta',
  'Donors and community supporters needed a transparent, trustworthy online home to view foundation programs, activities, and contact channels.',
  'Developed a clean Laravel Blade web portal highlighting foundation identity, care programs, and streamlined donor outreach.',
  'Strengthened digital trust and discoverability for Panti Al-Idris.',
  '[{"label":"Stack","value":"Laravel + Blade"},{"label":"Domain","value":"Non-Profit"},{"label":"Focus","value":"Trust & UX"}]'::jsonb,
  array['Laravel','Blade','Non-Profit'], '#D49854', 'cream', '/logos/panti-al-idris.jpg', 14
),
(
  'ai-agentku', 'AI-Agentku (JARVIS)', 'Academic Research AI Agent · Gemini', 'Indonesia', '2026', 'live', false,
  'https://github.com/faiz-jihad/AI-agentku',
  'JARVIS + ResearchGPT — intelligent student AI assistant powered by Python 3.9+ and Google Gemini for deep academic research workflows (1★).',
  'FILE 16', 'Open Source AI Tool (1★)',
  'University students spend hours switching between search tabs, PDFs, and notes when synthesizing academic literature.',
  'Built a Python agentic research assistant powered by Gemini AI capable of structured summarization and deep academic Q&A.',
  'Published open-source on GitHub earning community star recognition.',
  '[{"label":"Model","value":"Gemini AI"},{"label":"Stack","value":"Python 3.9+"},{"label":"Type","value":"AI Agent"}]'::jsonb,
  array['Python','Gemini AI','AI Agent','Research'], '#E0A04E', 'slate', null, 15
),
(
  'mataceria-refraksi', 'MataCeria Refraction', 'Telemedicine & Refraction Backend', 'Indonesia', '2026', 'live', false,
  'https://github.com/faiz-jihad/Backend-Refraksi',
  'Production-ready Laravel 11 & React 18 backend for refraction analytics, telemedicine services, mobile API integration, and custom dashboarding.',
  'FILE 17', 'MataCeria Health Ecosystem',
  'Optometry clinics and mobile patients lacked a unified API backend linking refraction analytics with telemedicine consultations.',
  'Architected a Laravel 11 REST backend paired with a React 18 + Vite 5 dashboard for analytics, records, and mobile client syncing.',
  'Extends the MataCeria ecosystem with a clean, scalable clinical backend.',
  '[{"label":"Backend","value":"Laravel 11"},{"label":"Dashboard","value":"React 18 + Vite"},{"label":"Domain","value":"Telemedicine"}]'::jsonb,
  array['Laravel 11','React 18','Telemedicine','API'], '#B1261A', 'noir', null, 16
),
(
  'database-warriors-quiz', 'Database Warriors v9', 'Realtime Multiplayer Quiz · Firebase', 'Live on Vercel', '2025', 'live', false,
  'https://gamequiz-live-server.vercel.app',
  'Real-time multiplayer database quiz game with a cyberpunk UI, Firebase Realtime Database sync, anti-cheat guardrails, power-ups, and admin panel.',
  'FILE 18', 'Live Classroom Game',
  'Database exams and review sessions felt dry without interactive real-time competition and tab-switch anti-cheat controls.',
  'Built a real-time multiplayer HTML/Tailwind/Firebase app featuring live leaderboards, power-ups, anti-cheat detection, and host controls.',
  'Deployed live on Vercel for instant browser-based multiplayer sessions.',
  '[{"label":"Realtime","value":"Firebase RTDB"},{"label":"UI","value":"Tailwind CSS"},{"label":"Deploy","value":"Vercel Live"}]'::jsonb,
  array['Firebase','Realtime','Tailwind','Live'], '#EE5A43', 'noir', '/projects/database-warriors.png', 17
)
on conflict (slug) do nothing;

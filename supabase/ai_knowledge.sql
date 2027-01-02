-- =====================================================================
-- AI CHATBOT KNOWLEDGE BASE — SUPABASE TABLE & RLS POLICIES
-- Run in: Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

create table if not exists public.ai_knowledge (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (
    category in ('Profil', 'Pendidikan', 'Skills', 'Projects', 'Experience', 'Achievements', 'Contact', 'FAQ')
  ),
  content text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_ai_knowledge_active_cat on public.ai_knowledge (is_active, category);
create index if not exists idx_ai_knowledge_updated_at on public.ai_knowledge (updated_at desc);

drop trigger if exists trg_ai_knowledge_updated_at on public.ai_knowledge;
create trigger trg_ai_knowledge_updated_at
  before update on public.ai_knowledge
  for each row
  execute function public.set_updated_at();

alter table public.ai_knowledge enable row level security;

-- Public chatbot can only read active knowledge items
drop policy if exists "Public can read active knowledge" on public.ai_knowledge;
create policy "Public can read active knowledge"
  on public.ai_knowledge for select to anon, authenticated
  using (is_active = true or (auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

-- Only admin can insert, update, delete
drop policy if exists "Admin can insert knowledge" on public.ai_knowledge;
create policy "Admin can insert knowledge"
  on public.ai_knowledge for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Admin can update knowledge" on public.ai_knowledge;
create policy "Admin can update knowledge"
  on public.ai_knowledge for update to authenticated
  using ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

drop policy if exists "Admin can delete knowledge" on public.ai_knowledge;
create policy "Admin can delete knowledge"
  on public.ai_knowledge for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'faizalba74@gmail.com');

-- Initial grounded seed data (verified portfolio facts only)
insert into public.ai_knowledge (title, category, content, is_active) values
(
  'Profil Singkat Faiz',
  'Profil',
  'Faiz Jihad Al Baihaqi adalah mahasiswa Teknik Informatika di Politeknik Negeri Indramayu yang fokus pada pengembangan Backend API, aplikasi Web Full-Stack, aplikasi Mobile (Flutter), dan integrasi AI/RAG. Berbasis di Indramayu, Indonesia.',
  true
),
(
  'Pendidikan',
  'Pendidikan',
  'Mahasiswa Teknik Informatika di Politeknik Negeri Indramayu (Polindra), angkatan 2024–2026.',
  true
),
(
  'Tech Stack Utama',
  'Skills',
  'Backend: FastAPI (Python), Laravel (PHP), REST API, PostgreSQL, Supabase. Frontend: React, TypeScript, Vite, Tailwind CSS. Mobile: Flutter. DevOps & Tools: Docker, Git, GitHub (47+ repo publik), Vercel. AI: RAG workflows, chatbot dokumen, integrasi LLM, computer vision.',
  true
),
(
  'Pengalaman Magang & Kampus',
  'Experience',
  'Pernah magang 6 bulan sebagai Backend / Full-Stack Developer di IT Solution Yogyakarta (01 Juli – 12 Desember 2026), mengerjakan REST API, database, Docker, SIMPAD, Casablanca Lilrijal, Tobacco Factory ERP, dan Rute Kita. Di kampus aktif sebagai Google Student Ambassador 2026 dan anggota GDG Polindra. Sebelumnya Head of Media Branding di Forum OSIS Jawa Barat.',
  true
),
(
  'Pencapaian & Sertifikasi',
  'Achievements',
  'Memiliki 10 sertifikat terverifikasi di LinkedIn, termasuk: 2nd Place Poster Category KMIPN VIII 2026 (PNUP), MAGMA Indonesia API Hack 2026 Youth Innovator (ESDM RI), Google Student Ambassador Programme, IBM AI Ethics & Introduction to Generative AI, CODEPOLITAN Generatif AI, UGM JOINTS Hackathon (11th standings), Kolokium PSDMBP 2026, dan Hafiz Certificate 15 Juz.',
  true
),
(
  'Kontak & Cara Kerja Sama',
  'Contact',
  'Email resmi: faizalba74@gmail.com. GitHub: https://github.com/faiz-jihad. LinkedIn: https://www.linkedin.com/in/faiz-jihad-al-baihaqi-08a947321/. Calon klien bisa langsung mengisi ringkasan proyek di halaman #/prd.',
  true
),
(
  'FAQ Proyek Klien',
  'FAQ',
  'Layanan meliputi pembuatan website profil & promosi, web app/dashboard, aplikasi mobile Flutter, integrasi AI/chatbot, toko online/POS, dan perbaikan sistem lama. Balasan biasanya dalam 1x24 jam via email. Estimasi waktu dan harga dibahas di awal sesuai ruang lingkup.',
  true
),
(
  'Cara Order Jasa & Alur Kerja',
  'FAQ',
  '1) Buka menu "Buat Proyek" (#/prd) dan isi 5 langkah singkat (kontak, layanan, fitur, waktu, budget). 2) Kirim ringkasannya — otomatis masuk ke email faizalba74@gmail.com dan kamu dapat salinan file .md. 3) Faiz balas maksimal 1x24 jam untuk diskusi fitur & harga akhir. 4) Setelah sepakat, mulai pengerjaan dengan update progres rutin sampai serah terima kode.',
  true
),
(
  'Proyek Web & Klien (GitHub)',
  'Projects',
  'Beberapa proyek web utama di GitHub (github.com/faiz-jihad): (1) Kost H Royani — website properti Indramayu pakai React 19, Vite, Tailwind v4, SEO/GEO/AEO (kost-hroyani.vercel.app). (2) BSQ ALL-FIVE — portal tim basket Cirebon dengan showcase 3D, jadwal, tiket, dan merch (web-basketball-team.vercel.app). (3) DVDs Zone UK — toko online untuk klien Inggris pakai Supabase & Stripe. (4) SIMPAD — sistem informasi manajemen sekolah pakai Laravel & Filament v3. (5) BUMDES & CPO Sport — marketplace dan sistem booking lapangan badminton. (6) Campus Expo 2026 (ILMA Al-Hikmah).',
  true
),
(
  'Proyek AI & Hackathon (GitHub)',
  'Projects',
  'Proyek AI & hackathon Faiz: (1) AURA-JKN — sistem deteksi anomali/anti-fraud berbasis graph (Hetero R-GCN / GraphSAGE, XAI, LLM Audit Copilot). (2) MAGMA API Hack (Kementerian ESDM) — aplikasi IMAS pakai Nuxt & MAGMA Indonesia API untuk mitigasi vulkanik/geologi. (3) Seed AI (Hackathon ITB) — deteksi penyakit tanaman pintar. (4) P.A.D.I. (KMIPN VIII 2026) — solusi smart farming, meraih Juara 2 Poster Category. (5) Retiva (UGM JOINTS Hackathon) — peringkat 11 standings. (6) TEMAN DAFTAR (Sinarmas x Meta).',
  true
),
(
  'Detail Sertifikasi LinkedIn (10 Verified)',
  'Achievements',
  'Daftar 10 sertifikat di LinkedIn Faiz (linkedin.com/in/faiz-jihad-al-baihaqi-08a947321): 1) MAGMA Indonesia API Hack 2026: Youth Innovator (ESDM RI, ID 10.Stf/GL.06/BGV/2026). 2) Industrial Internship Full-Stack Dev (IT Solution Yogyakarta). 3) 2nd Place | KMIPN VIII 2026 (PNUP). 4) Google Student Ambassador Programme (Google Indonesia). 5) AI Ethics (IBM, ID ALM-COURSE_4058927). 6) Introduction to Generative AI (IBM, ID ALM-COURSE_4058859). 7) Dasar-dasar dan Penggunaan Generatif AI (CODEPOLITAN, ID CPRAI-CR/2026/IV/2251). 8) Hackathon Participation 11th Standings (UGM). 9) Kolokium Kegiatan PSDMBP Tahun 2026 (Kementerian ESDM). 10) Hafiz Certificate 15 Juz (Al-Hikmah Cirebon).',
  true
),
(
  'Layanan & Kisaran Budget',
  'FAQ',
  'Estimasi umum di halaman #/prd: Di bawah Rp5 jt (halaman simpel/perbaikan kecil), Rp5–15 jt (website dinamis/versi awal), Rp15–30 jt (web app usaha lengkap/AI), Di atas Rp30 jt (sistem besar/multi-platform), atau Ngobrol dulu sesuai ruang lingkup. Target waktu: Cepat (<1 bulan), Normal (1–3 bulan), Santai (>3 bulan).',
  true
)
on conflict do nothing;


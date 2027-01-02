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
)
on conflict do nothing;


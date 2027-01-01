export interface PrdOption {
  id: string;
  label: string;
  description: string;
}

export interface PrdFormData {
  // Step 1 — Informasi Dasar
  clientName: string;
  clientEmail: string;
  clientWhatsapp: string;
  projectName: string;
  problemDescription: string;
  // Step 2 — Jenis Layanan & Platform
  services: string[];
  // Step 3 — Fitur Utama
  features: string[];
  customFeatures: string;
  // Step 4 — Estimasi Waktu & Anggaran
  timeline: string;
  budget: string;
  referenceUrl: string;
}

export const INITIAL_PRD_DATA: PrdFormData = {
  clientName: '',
  clientEmail: '',
  clientWhatsapp: '',
  projectName: '',
  problemDescription: '',
  services: [],
  features: [],
  customFeatures: '',
  timeline: '',
  budget: '',
  referenceUrl: '',
};

export const SERVICE_OPTIONS: PrdOption[] = [
  {
    id: 'company-profile',
    label: 'Website Profil & Promosi',
    description: 'Kenalkan bisnis Anda di internet.',
  },
  {
    id: 'web-app-custom',
    label: 'Aplikasi Web Khusus',
    description: 'Dashboard & kelola operasional usaha.',
  },
  {
    id: 'mobile-app',
    label: 'Aplikasi HP (Android & iOS)',
    description: 'Nyaman dipakai langsung di ponsel.',
  },
  {
    id: 'ai-integration',
    label: 'Asisten Pintar (AI)',
    description: 'Bantu jawab chat & kerja otomatis.',
  },
  {
    id: 'ecommerce-pos',
    label: 'Toko Online & Kasir',
    description: 'Jualan, atur stok, dan transaksi.',
  },
  {
    id: 'redesign-fix',
    label: 'Perbaiki yang Sudah Ada',
    description: 'Rapikan tampilan atau perbaiki kendala.',
  },
];

export const FEATURE_OPTIONS: PrdOption[] = [
  {
    id: 'auth-roles',
    label: 'Akun & Login',
    description: 'Atur siapa saja yang boleh masuk.',
  },
  {
    id: 'online-payment',
    label: 'Pembayaran Online',
    description: 'Terima transfer, e-wallet, atau QRIS.',
  },
  {
    id: 'notifications',
    label: 'Pesan Otomatis',
    description: 'Kirim info lewat WhatsApp atau email.',
  },
  {
    id: 'data-export',
    label: 'Laporan & Rekap',
    description: 'Simpan laporan ke PDF atau Excel.',
  },
  {
    id: 'third-party-api',
    label: 'Peta & Layanan Lain',
    description: 'Tambahkan lokasi peta atau cek ongkir.',
  },
  {
    id: 'ai-features',
    label: 'Fitur Pintar (AI)',
    description: 'Tanya jawab otomatis atau baca gambar.',
  },
];

export const TIMELINE_OPTIONS: PrdOption[] = [
  {
    id: 'urgent',
    label: 'Cepat (< 1 bulan)',
    description: 'Fokus ke fitur paling penting dulu.',
  },
  {
    id: 'normal',
    label: 'Normal (1–3 bulan)',
    description: 'Waktu ideal agar hasilnya maksimal.',
  },
  {
    id: 'flexible',
    label: 'Santai (> 3 bulan)',
    description: 'Cocok untuk pengerjaan bertahap.',
  },
  {
    id: 'unsure',
    label: 'Belum pasti',
    description: 'Kita atur jadwalnya bersama nanti.',
  },
];

export const BUDGET_OPTIONS: PrdOption[] = [
  {
    id: 'under-5m',
    label: 'Di bawah Rp5 jt',
    description: 'Untuk kebutuhan sederhana.',
  },
  {
    id: '5m-15m',
    label: 'Rp5 – 15 jt',
    description: 'Untuk website atau versi awal.',
  },
  {
    id: '15m-30m',
    label: 'Rp15 – 30 jt',
    description: 'Untuk aplikasi usaha lengkap.',
  },
  {
    id: 'above-30m',
    label: 'Di atas Rp30 jt',
    description: 'Untuk skala besar & fitur kompleks.',
  },
  {
    id: 'discuss',
    label: 'Diskusi dulu',
    description: 'Kita sesuaikan dengan kebutuhan Anda.',
  },
];

export function formatIndonesianTimestamp(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export function getSelectedLabels(ids: string[], options: PrdOption[]): string[] {
  return ids
    .map((id) => options.find((opt) => opt.id === id)?.label)
    .filter((val): val is string => Boolean(val));
}

export function getOptionLabel(id: string, options: PrdOption[]): string {
  return options.find((opt) => opt.id === id)?.label || id || 'Belum dipilih';
}

export function generatePrdMarkdown(data: PrdFormData, submittedAt?: string): string {
  const timestamp = submittedAt || formatIndonesianTimestamp();
  const projectTitle = data.projectName.trim() || 'Proyek Tanpa Judul';
  const serviceLabels = getSelectedLabels(data.services, SERVICE_OPTIONS);
  const featureLabels = getSelectedLabels(data.features, FEATURE_OPTIONS);
  const timelineLabel = getOptionLabel(data.timeline, TIMELINE_OPTIONS);
  const budgetLabel = getOptionLabel(data.budget, BUDGET_OPTIONS);

  const lines: string[] = [
    `# Product Requirements Document (PRD)`,
    `## ${projectTitle}`,
    ``,
    `> Dokumen ini disusun otomatis melalui PRD Builder · ${timestamp} WIB`,
    ``,
    `---`,
    ``,
    `### 1. Ringkasan Eksekutif`,
    `**${projectTitle}** adalah inisiatif pengembangan perangkat lunak yang diajukan oleh **${data.clientName.trim() || 'Calon Klien'}**. Proyek ini mencakup ${serviceLabels.length > 0 ? serviceLabels.join(', ') : 'solusi digital yang akan didiskusikan lebih lanjut'} dengan estimasi waktu **${timelineLabel}** dan kisaran anggaran **${budgetLabel}**.`,
    ``,
    `### 2. Latar Belakang Masalah`,
    data.problemDescription.trim() || 'Deskripsi masalah akan dilengkapi saat sesi diskusi awal.',
    ``,
    `### 3. Target Layanan & Platform`,
    ...(serviceLabels.length > 0
      ? serviceLabels.map((label) => `- ${label}`)
      : ['- Belum ditentukan (akan didiskusikan bersama developer)']),
    ``,
    `### 4. Daftar Fitur Utama (Scope of Work)`,
    ...(featureLabels.length > 0
      ? featureLabels.map((label) => `- [ ] ${label}`)
      : ['- [ ] Ruang lingkup fitur inti akan dirumuskan saat discovery call']),
  ];

  if (data.customFeatures.trim()) {
    lines.push(``, `#### Fitur Khusus Tambahan`, data.customFeatures.trim());
  }

  lines.push(
    ``,
    `### 5. Estimasi Timeline & Anggaran`,
    `- **Target Waktu Selesai:** ${timelineLabel}`,
    `- **Estimasi Anggaran:** ${budgetLabel}`,
  );

  if (data.referenceUrl.trim()) {
    lines.push(`- **Referensi Aplikasi / Website:** ${data.referenceUrl.trim()}`);
  }

  lines.push(
    ``,
    `### 6. Informasi Kontak Klien`,
    `- **Nama / Bisnis / Instansi:** ${data.clientName.trim() || '-'}`,
    `- **Email:** ${data.clientEmail.trim() || '-'}`,
    `- **Nomor WhatsApp:** ${data.clientWhatsapp.trim() || '-'}`,
    ``,
    `### 7. Langkah Selanjutnya`,
    `1. Developer meninjau kelayakan teknis dan estimasi ruang lingkup berdasarkan PRD ini.`,
    `2. Penjadwalan sesi diskusi singkat (15–30 menit) untuk menyamakan ekspektasi.`,
    `3. Pengiriman proposal final beserta roadmap pengerjaan dan penawaran harga.`,
    ``,
    `---`,
    `*Dibuat melalui Portfolio & Client Brief Studio — Faiz Jihad Al Baihaqi*`,
  );

  return lines.join('\n');
}

export function buildMailtoFallbackUrl(data: PrdFormData, developerEmail: string): string {
  const subject = `[PRD Proyek] ${data.projectName.trim() || 'Proyek Baru'} — ${data.clientName.trim() || 'Klien'}`;
  const body = generatePrdMarkdown(data);
  const clippedBody = body.length > 1800 ? `${body.slice(0, 1800)}\n\n[Silakan lampirkan file .md yang sudah diunduh untuk detail lengkap]` : body;
  return `mailto:${encodeURIComponent(developerEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(clippedBody)}`;
}


import type { LangCode } from '../context/PortfolioContext';
import type { PrdOption } from '../lib/prdGenerator';

export interface PrdCopy {
  steps: { id: number; short: string; title: string }[];
  backHome: string;
  contactHeading: string;
  projectHeading: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  waLabel: string;
  waPlaceholder: string;
  projLabel: string;
  projPlaceholder: string;
  probLabel: string;
  probPlaceholder: string;
  servicesHint: string;
  featuresHint: string;
  customFeatLabel: string;
  customFeatPlaceholder: string;
  timelineLabel: string;
  budgetLabel: string;
  refLabel: string;
  refPlaceholder: string;
  readyTitle: string;
  readySub: string;
  checkHint: string;
  tabClean: string;
  tabMarkdown: string;
  execTitle: string;
  execJoin: (proj: string, client: string, services: string, time: string, budget: string) => string;
  probTitle: string;
  scopeTitle: string;
  scopeEmpty: string;
  extraLabel: string;
  copyBtn: string;
  copiedBtn: string;
  downloadMd: string;
  downloadTxt: string;
  nextBtn: string;
  editBackBtn: string;
  sendBtn: string;
  sendingBtn: string;
  successTitle: string;
  successDesc: (name: string, proj: string, at: string) => string;
  nextStepsTitle: string;
  nextStep1: string;
  nextStep2: string;
  nextStep3: string;
  saveCopyBtn: string;
  newPrdBtn: string;
  fallbackMailBtn: string;
  sideDefaultProject: string;
  sideBy: string;
  sideDefaultClient: string;
  sidePlatform: string;
  sideFeatures: string;
  sideTime: string;
  sideEmail: string;
  sideSelected: (n: number) => string;
  sideNotChosen: string;
  sideOptional: string;
  sideFeatureCount: (n: number) => string;
  sideFreeConsult: string;
  sideFreeSub: string;
  sideSession: string;
  sideFree: string;
  sideBudget: string;
  trustTitle: string;
  trust1: string;
  trust2: string;
  trust3: string;
  errName: string;
  errEmailEmpty: string;
  errEmailInvalid: string;
  errWa: string;
  errProj: string;
  errProb: string;
  errService: string;
  errTime: string;
  errBudget: string;
  errSend: string;
  errNetwork: string;
  services: PrdOption[];
  features: PrdOption[];
  timelines: PrdOption[];
  budgets: PrdOption[];
}

export const PRD_COPY: Record<LangCode, PrdCopy> = {
  id: {
    steps: [
      { id: 1, short: 'Kontak', title: 'Ceritain idenya dulu' },
      { id: 2, short: 'Layanan', title: 'Mau bikin apa?' },
      { id: 3, short: 'Fitur', title: 'Fitur yang kepakai' },
      { id: 4, short: 'Waktu & Dana', title: 'Target waktu & budget' },
      { id: 5, short: 'Kirim', title: 'Cek sebentar, lalu kirim' },
    ],
    backHome: 'Balik ke Portfolio',
    contactHeading: 'Kontak Kamu',
    projectHeading: 'Soal Proyeknya',
    nameLabel: 'Nama / Usaha',
    namePlaceholder: 'Budi / Kopi Kita',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@email.com',
    waLabel: 'Nomor WhatsApp',
    waPlaceholder: '0812-xxxx-xxxx',
    projLabel: 'Nama Proyek',
    projPlaceholder: 'Booking Lapangan',
    probLabel: 'Masalah apa yang mau diberesin?',
    probPlaceholder: 'Misal: order masih lewat chat, jadwal sering tabrakan, susah rekap...',
    servicesHint: 'Boleh pilih lebih dari satu.',
    featuresHint: 'Centang yang beneran perlu aja. Boleh kosongin.',
    customFeatLabel: 'Ada request khusus? (opsional)',
    customFeatPlaceholder: 'Tulis singkat di sini kalau ada...',
    timelineLabel: 'Kapan target jadinya?',
    budgetLabel: 'Kisaran budget',
    refLabel: 'Contoh web / aplikasi yang disuka (opsional)',
    refPlaceholder: 'https://contoh.com atau nama aplikasinya',
    readyTitle: 'Ringkasan sudah jadi!',
    readySub: 'Cek bentar, kalau pas langsung kirim.',
    checkHint: 'Cek ulang sebelum dikirim.',
    tabClean: 'Rapi',
    tabMarkdown: 'Markdown',
    execTitle: 'Ringkasan',
    execJoin: (proj, client, services, time, budget) =>
      `${proj} dari ${client}. Fokusnya di ${services}. Target waktu ${time}, budget sekitar ${budget}.`,
    probTitle: 'Masalah yang Diberesin',
    scopeTitle: 'Fitur Pilihan',
    scopeEmpty: 'Kita bahas bareng pas ngobrol nanti.',
    extraLabel: 'Tambahan:',
    copyBtn: 'Salin',
    copiedBtn: 'Kesalin!',
    downloadMd: 'Simpan .md',
    downloadTxt: 'Simpan .txt',
    nextBtn: 'Lanjut',
    editBackBtn: 'Ubah Lagi',
    sendBtn: 'Kirim Sekarang',
    sendingBtn: 'Lagi ngirim...',
    successTitle: 'Sudah Terkirim!',
    successDesc: (name, proj, at) =>
      `Makasih, ${name}. Ringkasan buat ${proj} sudah masuk ke email saya (${at} WIB).`,
    nextStepsTitle: 'Habis ini gimana?',
    nextStep1: 'Saya baca dulu kebutuhan proyek kamu.',
    nextStep2: 'Saya bales lewat email atau WA maksimal 1×24 jam.',
    nextStep3: 'Ngobrol singkat buat pastiin fitur dan harga akhir.',
    saveCopyBtn: 'Simpan File (.md)',
    newPrdBtn: 'Bikin Baru',
    fallbackMailBtn: 'Kirim lewat Email',
    sideDefaultProject: 'Proyek Baru Kamu',
    sideBy: 'dari',
    sideDefaultClient: 'Calon Klien',
    sidePlatform: 'Layanan',
    sideFeatures: 'Fitur',
    sideTime: 'Waktu',
    sideEmail: 'Email',
    sideSelected: (n) => `${n} dipilih`,
    sideNotChosen: 'Belum dipilih',
    sideOptional: 'Bebas',
    sideFeatureCount: (n) => `${n} fitur`,
    sideFreeConsult: 'Ngobrol awal gratis',
    sideFreeSub: '+ kamu dapet salinan ringkasannya (.md).',
    sideSession: 'Diskusi & ringkasan',
    sideFree: 'Gratis',
    sideBudget: 'Budget',
    trustTitle: 'Biar sama-sama enak',
    trust1: 'Harga dan jadwal jelas dari awal.',
    trust2: 'Kode dan hasil akhir milik kamu penuh.',
    trust3: 'Dibales dalam 24 jam via email.',
    errName: 'Isi dulu nama atau nama usaha kamu.',
    errEmailEmpty: 'Isi email aktif biar bisa saya bales.',
    errEmailInvalid: 'Format emailnya belum bener (contoh: nama@email.com).',
    errWa: 'Isi nomor WhatsApp yang aktif.',
    errProj: 'Kasih nama singkat buat proyeknya.',
    errProb: 'Ceritain dikit masalahnya (minimal 15 huruf).',
    errService: 'Pilih minimal 1 jenis layanan dulu.',
    errTime: 'Pilih perkiraan target waktu selesai.',
    errBudget: 'Pilih kisaran budget (boleh pilih "Ngobrol dulu").',
    errSend: 'Pengiriman otomatis lagi gagal. Pakai tombol Email di bawah aja.',
    errNetwork: 'Nggak bisa nyambung ke server email. Cek koneksi atau pakai Email di bawah.',
    services: [
      { id: 'company-profile', label: 'Website Profil & Promosi', description: 'Buat ngenalin usaha di Google.' },
      { id: 'web-app-custom', label: 'Web App & Dashboard', description: 'Ngatur data dan kerjaan harian.' },
      { id: 'mobile-app', label: 'Aplikasi HP (Android/iOS)', description: 'Pakai Flutter, enak dipakai di ponsel.' },
      { id: 'ai-integration', label: 'Tools AI / Chatbot', description: 'Bantu jawab chat atau olah dokumen.' },
      { id: 'ecommerce-pos', label: 'Toko Online & Kasir', description: 'Jualan, pantau stok, sama transaksi.' },
      { id: 'redesign-fix', label: 'Rapihin Sistem Lama', description: 'Benerin bug atau ganti tampilan.' },
    ],
    features: [
      { id: 'auth-roles', label: 'Login & Hak Akses', description: 'Bedain akun admin sama pengguna.' },
      { id: 'online-payment', label: 'Bayar Online / QRIS', description: 'Transfer otomatis, e-wallet, QRIS.' },
      { id: 'notifications', label: 'Notif Otomatis', description: 'Kabari user lewat WA atau email.' },
      { id: 'data-export', label: 'Laporan & Rekap', description: 'Unduh data ke PDF atau Excel.' },
      { id: 'third-party-api', label: 'Peta & Koneksi Luar', description: 'Lokasi maps, cek ongkir, dan lainnya.' },
      { id: 'ai-features', label: 'Fitur AI', description: 'Tanya jawab dokumen atau baca foto.' },
    ],
    timelines: [
      { id: 'urgent', label: 'Cepat (< 1 bulan)', description: 'Kejar fitur paling penting dulu.' },
      { id: 'normal', label: 'Normal (1–3 bulan)', description: 'Pas buat hasil rapi dan dites.' },
      { id: 'flexible', label: 'Santai (> 3 bulan)', description: 'Enak buat rilis bertahap.' },
      { id: 'unsure', label: 'Belum tau', description: 'Kita atur jadwalnya bareng.' },
    ],
    budgets: [
      { id: 'under-5m', label: 'Di bawah Rp5 jt', description: 'Buat halaman simpel atau perbaikan kecil.' },
      { id: '5m-15m', label: 'Rp5 – 15 jt', description: 'Website dinamis atau versi awal.' },
      { id: '15m-30m', label: 'Rp15 – 30 jt', description: 'Web app usaha lengkap atau AI.' },
      { id: 'above-30m', label: 'Di atas Rp30 jt', description: 'Sistem besar atau multi-platform.' },
      { id: 'discuss', label: 'Ngobrol dulu', description: 'Kita sesuaikan sama kebutuhan.' },
    ],
  },
  en: {
    steps: [
      { id: 1, short: 'Basics', title: 'Start with the idea' },
      { id: 2, short: 'Scope', title: 'What are we building?' },
      { id: 3, short: 'Features', title: 'Pick what you need' },
      { id: 4, short: 'Timeline', title: 'Timing & budget' },
      { id: 5, short: 'Send', title: 'Check and send' },
    ],
    backHome: 'Back to portfolio',
    contactHeading: 'Your contact',
    projectHeading: 'The project',
    nameLabel: 'Name / company',
    namePlaceholder: 'Alex / Corner Coffee',
    emailLabel: 'Email',
    emailPlaceholder: 'name@company.com',
    waLabel: 'WhatsApp',
    waPlaceholder: '+62 812-xxxx-xxxx',
    projLabel: 'Project name',
    projPlaceholder: 'Court Booking App',
    probLabel: 'What problem are we fixing?',
    probPlaceholder: 'Example: Orders sit in chat threads, schedules collide, reports take hours...',
    servicesHint: 'Pick as many as you need.',
    featuresHint: 'Only check what matters for v1. Totally optional.',
    customFeatLabel: 'Anything else? (optional)',
    customFeatPlaceholder: 'Drop a quick note...',
    timelineLabel: 'Target launch',
    budgetLabel: 'Rough budget',
    refLabel: 'Site or app you like (optional)',
    refPlaceholder: 'https://linear.app or an app name',
    readyTitle: 'Brief is ready.',
    readySub: 'Skim it once, then hit send.',
    checkHint: 'Quick sanity check before sending.',
    tabClean: 'Preview',
    tabMarkdown: 'Markdown',
    execTitle: 'Summary',
    execJoin: (proj, client, services, time, budget) =>
      `${proj} for ${client}. Covers ${services}. Target: ${time}. Budget: ${budget}.`,
    probTitle: 'Problem',
    scopeTitle: 'Features',
    scopeEmpty: 'We will map this out on our first call.',
    extraLabel: 'Extra:',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    downloadMd: 'Download .md',
    downloadTxt: 'Download .txt',
    nextBtn: 'Next',
    editBackBtn: 'Edit',
    sendBtn: 'Send brief',
    sendingBtn: 'Sending...',
    successTitle: 'Sent.',
    successDesc: (name, proj, at) =>
      `Thanks, ${name}. Your brief for ${proj} hit my inbox (${at}).`,
    nextStepsTitle: 'What happens next',
    nextStep1: 'I read the brief.',
    nextStep2: 'I reply via email or WhatsApp within 24 hours.',
    nextStep3: 'Short call to lock scope and price.',
    saveCopyBtn: 'Save .md',
    newPrdBtn: 'New brief',
    fallbackMailBtn: 'Open email app',
    sideDefaultProject: 'Your new project',
    sideBy: 'by',
    sideDefaultClient: 'Client',
    sidePlatform: 'Type',
    sideFeatures: 'Features',
    sideTime: 'Timing',
    sideEmail: 'Email',
    sideSelected: (n) => `${n} picked`,
    sideNotChosen: 'Not set',
    sideOptional: 'Optional',
    sideFeatureCount: (n) => `${n} picked`,
    sideFreeConsult: 'Free first chat',
    sideFreeSub: 'Plus you keep the .md file.',
    sideSession: 'Discovery & brief',
    sideFree: 'Free',
    sideBudget: 'Budget',
    trustTitle: 'Straightforward terms',
    trust1: 'Scope and price agreed before coding.',
    trust2: 'You own the repo and final code.',
    trust3: 'Reply within 24 hours by email.',
    errName: 'Add your name or company.',
    errEmailEmpty: 'Add an email so I can reply.',
    errEmailInvalid: 'That email looks off (try name@company.com).',
    errWa: 'Add an active WhatsApp number.',
    errProj: 'Give the project a short name.',
    errProb: 'Write a quick line about the problem (15+ chars).',
    errService: 'Pick at least one option.',
    errTime: 'Pick a rough timeline.',
    errBudget: 'Pick a budget range (or "Let\'s talk").',
    errSend: 'Auto-send failed. Use the email button below instead.',
    errNetwork: 'Can not reach the email endpoint. Check your connection or use email below.',
    services: [
      { id: 'company-profile', label: 'Marketing Site', description: 'Fast site to explain what you sell.' },
      { id: 'web-app-custom', label: 'Web App / Dashboard', description: 'Internal tools, portals, and admin panels.' },
      { id: 'mobile-app', label: 'Mobile App (Flutter)', description: 'One codebase for Android and iOS.' },
      { id: 'ai-integration', label: 'AI / Chatbot', description: 'RAG search, OCR, or task automation.' },
      { id: 'ecommerce-pos', label: 'Store & POS', description: 'Catalog, stock tracking, and checkout.' },
      { id: 'redesign-fix', label: 'Fix Existing App', description: 'Clean up UI, bugs, or slow queries.' },
    ],
    features: [
      { id: 'auth-roles', label: 'Auth & Roles', description: 'Admin and user accounts.' },
      { id: 'online-payment', label: 'Payments / QRIS', description: 'Transfers, e-wallets, or QRIS.' },
      { id: 'notifications', label: 'Alerts', description: 'WhatsApp, email, or push pings.' },
      { id: 'data-export', label: 'Reports & Export', description: 'Tables, filters, PDF, or Excel.' },
      { id: 'third-party-api', label: 'Maps & APIs', description: 'Location pins, shipping, webhooks.' },
      { id: 'ai-features', label: 'AI Features', description: 'Doc Q&A or image detection.' },
    ],
    timelines: [
      { id: 'urgent', label: 'Fast (< 1 mo)', description: 'Core v1 only.' },
      { id: 'normal', label: 'Normal (1–3 mo)', description: 'Time to build and test right.' },
      { id: 'flexible', label: 'Flexible (3+ mo)', description: 'Good for phased rollouts.' },
      { id: 'unsure', label: 'Not sure', description: 'We can figure it out together.' },
    ],
    budgets: [
      { id: 'under-5m', label: 'Under Rp5M', description: 'Simple pages or small fixes.' },
      { id: '5m-15m', label: 'Rp5 – 15M', description: 'Dynamic sites or v1 builds.' },
      { id: '15m-30m', label: 'Rp15 – 30M', description: 'Full web apps or AI tools.' },
      { id: 'above-30m', label: 'Above Rp30M', description: 'Larger multi-part systems.' },
      { id: 'discuss', label: "Let's talk", description: 'Depends on final scope.' },
    ],
  },
};

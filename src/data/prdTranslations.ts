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
      { id: 1, short: 'Data & Ide', title: 'Ceritakan ide Anda' },
      { id: 2, short: 'Layanan', title: 'Pilih jenis layanan' },
      { id: 3, short: 'Fitur', title: 'Pilih fitur utama' },
      { id: 4, short: 'Waktu & Dana', title: 'Target waktu & dana' },
      { id: 5, short: 'Kirim', title: 'Cek & kirim ringkasan' },
    ],
    backHome: 'Kembali ke Portfolio',
    contactHeading: 'Kontak Anda',
    projectHeading: 'Tentang Proyek',
    nameLabel: 'Nama / Usaha',
    namePlaceholder: 'Budi / Kopi Kita',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@email.com',
    waLabel: 'Nomor WhatsApp',
    waPlaceholder: '0812-xxxx-xxxx',
    projLabel: 'Nama Proyek',
    projPlaceholder: 'Booking Lapangan',
    probLabel: 'Apa yang ingin dibantu?',
    probPlaceholder: 'Contoh: Pesanan masih lewat chat, jadwal sering bentrok...',
    servicesHint: 'Boleh pilih lebih dari satu.',
    featuresHint: 'Pilih yang Anda butuhkan saja. Boleh dikosongkan.',
    customFeatLabel: 'Ada permintaan lain? (opsional)',
    customFeatPlaceholder: 'Tulis singkat jika ada...',
    timelineLabel: 'Target Waktu Selesai',
    budgetLabel: 'Estimasi Budget',
    refLabel: 'Referensi Aplikasi / Website (opsional)',
    refPlaceholder: 'https://contoh.com atau nama aplikasi serupa',
    readyTitle: 'Ringkasan proyek berhasil dibuat!',
    readySub: 'Tinggal cek sebentar lalu kirim.',
    checkHint: 'Cek singkat sebelum dikirim.',
    tabClean: 'Rapi',
    tabMarkdown: 'Markdown',
    execTitle: 'Ringkasan Singkat',
    execJoin: (proj, client, services, time, budget) =>
      `${proj} diajukan oleh ${client} mencakup ${services} dengan target waktu ${time} dan dana ${budget}.`,
    probTitle: 'Yang Ingin Diselesaikan',
    scopeTitle: 'Fitur Pilihan',
    scopeEmpty: 'Akan dirumuskan saat diskusi awal.',
    extraLabel: 'Tambahan:',
    copyBtn: 'Salin Teks',
    copiedBtn: 'Tersalin!',
    downloadMd: 'Unduh .md',
    downloadTxt: 'Unduh .txt',
    nextBtn: 'Lanjut',
    editBackBtn: 'Edit Kembali',
    sendBtn: 'Kirim Sekarang',
    sendingBtn: 'Mengirim...',
    successTitle: 'Berhasil Dikirim!',
    successDesc: (name, proj, at) =>
      `Terima kasih, ${name}. Ringkasan untuk ${proj} sudah masuk ke email developer pada ${at} WIB.`,
    nextStepsTitle: 'Langkah Selanjutnya',
    nextStep1: 'Developer membaca kebutuhan proyek Anda.',
    nextStep2: 'Dihubungi lewat email atau WhatsApp dalam 1×24 jam.',
    nextStep3: 'Diskusi singkat & penentuan harga akhir.',
    saveCopyBtn: 'Simpan Salinan (.md)',
    newPrdBtn: 'Buat Baru',
    fallbackMailBtn: 'Kirim via Aplikasi Email',
    sideDefaultProject: 'Proyek Digital Baru Anda',
    sideBy: 'oleh',
    sideDefaultClient: 'Calon Klien',
    sidePlatform: 'Layanan',
    sideFeatures: 'Fitur',
    sideTime: 'Waktu',
    sideEmail: 'Email',
    sideSelected: (n) => `${n} dipilih`,
    sideNotChosen: 'Belum dipilih',
    sideOptional: 'Opsional',
    sideFeatureCount: (n) => `${n} fitur`,
    sideFreeConsult: 'Gratis konsultasi awal',
    sideFreeSub: '& langsung dapat salinan ringkasan (.md).',
    sideSession: 'Diskusi awal & ringkasan',
    sideFree: 'Gratis',
    sideBudget: 'Estimasi Dana',
    trustTitle: 'Aman & jelas dari awal',
    trust1: 'Biaya & waktu disepakati di awal.',
    trust2: 'Hasil kerja sepenuhnya milik Anda.',
    trust3: 'Dibalas dalam 1×24 jam via email.',
    errName: 'Mohon isi nama atau usaha Anda.',
    errEmailEmpty: 'Mohon isi email yang aktif.',
    errEmailInvalid: 'Format email belum sesuai (contoh: nama@email.com).',
    errWa: 'Mohon isi nomor WhatsApp aktif Anda.',
    errProj: 'Mohon beri nama singkat untuk proyek Anda.',
    errProb: 'Ceritakan singkat apa yang ingin dibantu (minimal 15 huruf).',
    errService: 'Pilih minimal 1 jenis layanan.',
    errTime: 'Pilih perkiraan waktu selesai.',
    errBudget: 'Pilih kisaran dana (boleh pilih "Diskusi dulu").',
    errSend: 'Pengiriman otomatis sedang terkendala. Silakan kirim lewat tombol Email di bawah.',
    errNetwork: 'Tidak bisa terhubung ke server email. Pastikan internet aktif atau kirim lewat Email.',
    services: [
      { id: 'company-profile', label: 'Website Profil & Promosi', description: 'Kenalkan bisnis Anda di internet.' },
      { id: 'web-app-custom', label: 'Aplikasi Web Khusus', description: 'Dashboard & kelola operasional usaha.' },
      { id: 'mobile-app', label: 'Aplikasi HP (Android & iOS)', description: 'Nyaman dipakai langsung di ponsel.' },
      { id: 'ai-integration', label: 'Asisten Pintar (AI)', description: 'Bantu jawab chat & kerja otomatis.' },
      { id: 'ecommerce-pos', label: 'Toko Online & Kasir', description: 'Jualan, atur stok, dan transaksi.' },
      { id: 'redesign-fix', label: 'Perbaiki yang Sudah Ada', description: 'Rapikan tampilan atau perbaiki kendala.' },
    ],
    features: [
      { id: 'auth-roles', label: 'Akun & Login', description: 'Atur siapa saja yang boleh masuk.' },
      { id: 'online-payment', label: 'Pembayaran Online', description: 'Terima transfer, e-wallet, atau QRIS.' },
      { id: 'notifications', label: 'Pesan Otomatis', description: 'Kirim info lewat WhatsApp atau email.' },
      { id: 'data-export', label: 'Laporan & Rekap', description: 'Simpan laporan ke PDF atau Excel.' },
      { id: 'third-party-api', label: 'Peta & Layanan Lain', description: 'Tambahkan lokasi peta atau cek ongkir.' },
      { id: 'ai-features', label: 'Fitur Pintar (AI)', description: 'Tanya jawab otomatis atau baca gambar.' },
    ],
    timelines: [
      { id: 'urgent', label: 'Cepat (< 1 bulan)', description: 'Fokus ke fitur paling penting dulu.' },
      { id: 'normal', label: 'Normal (1–3 bulan)', description: 'Waktu ideal agar hasilnya maksimal.' },
      { id: 'flexible', label: 'Santai (> 3 bulan)', description: 'Cocok untuk pengerjaan bertahap.' },
      { id: 'unsure', label: 'Belum pasti', description: 'Kita atur jadwalnya bersama nanti.' },
    ],
    budgets: [
      { id: 'under-5m', label: 'Di bawah Rp5 jt', description: 'Untuk kebutuhan sederhana.' },
      { id: '5m-15m', label: 'Rp5 – 15 jt', description: 'Untuk website atau versi awal.' },
      { id: '15m-30m', label: 'Rp15 – 30 jt', description: 'Untuk aplikasi usaha lengkap.' },
      { id: 'above-30m', label: 'Di atas Rp30 jt', description: 'Untuk skala besar & fitur kompleks.' },
      { id: 'discuss', label: 'Diskusi dulu', description: 'Kita sesuaikan dengan kebutuhan Anda.' },
    ],
  },
  en: {
    steps: [
      { id: 1, short: 'Basics', title: 'Tell me your idea' },
      { id: 2, short: 'Service', title: 'Choose what you need' },
      { id: 3, short: 'Features', title: 'Pick key features' },
      { id: 4, short: 'Time & Budget', title: 'Timeline & budget' },
      { id: 5, short: 'Send', title: 'Review & send brief' },
    ],
    backHome: 'Back to Portfolio',
    contactHeading: 'Your Contact',
    projectHeading: 'About the Project',
    nameLabel: 'Name / Business',
    namePlaceholder: 'Alex / Coffee Shop',
    emailLabel: 'Email',
    emailPlaceholder: 'name@email.com',
    waLabel: 'WhatsApp Number',
    waPlaceholder: '+62 812-xxxx-xxxx',
    projLabel: 'Project Name',
    projPlaceholder: 'Court Booking App',
    probLabel: 'What do you need help with?',
    probPlaceholder: 'Example: Orders happen over chat and schedules keep overlapping...',
    servicesHint: 'You can pick more than one.',
    featuresHint: 'Pick only what matters for you. Optional.',
    customFeatLabel: 'Anything else in mind? (optional)',
    customFeatPlaceholder: 'Write a quick note if needed...',
    timelineLabel: 'Target Timeline',
    budgetLabel: 'Estimated Budget',
    refLabel: 'Reference Website / App (optional)',
    refPlaceholder: 'https://example.com or similar app name',
    readyTitle: 'Your project brief is ready!',
    readySub: 'Take a quick look, then hit send.',
    checkHint: 'Quick review before sending.',
    tabClean: 'Clean',
    tabMarkdown: 'Markdown',
    execTitle: 'Quick Summary',
    execJoin: (proj, client, services, time, budget) =>
      `${proj} requested by ${client} covers ${services} with a target timeline of ${time} and budget around ${budget}.`,
    probTitle: 'Goal / Problem',
    scopeTitle: 'Selected Features',
    scopeEmpty: 'Will be discussed on our first call.',
    extraLabel: 'Extra:',
    copyBtn: 'Copy Text',
    copiedBtn: 'Copied!',
    downloadMd: 'Download .md',
    downloadTxt: 'Download .txt',
    nextBtn: 'Continue',
    editBackBtn: 'Edit Again',
    sendBtn: 'Send Now',
    sendingBtn: 'Sending...',
    successTitle: 'Sent Successfully!',
    successDesc: (name, proj, at) =>
      `Thanks, ${name}. Your brief for ${proj} is now in the developer's inbox (${at}).`,
    nextStepsTitle: 'What Happens Next',
    nextStep1: 'The developer reviews your project brief.',
    nextStep2: 'You get a reply via email or WhatsApp within 24 hours.',
    nextStep3: 'Short chat to finalize scope and price.',
    saveCopyBtn: 'Save Copy (.md)',
    newPrdBtn: 'Start New Brief',
    fallbackMailBtn: 'Send via Email App',
    sideDefaultProject: 'Your New Digital Project',
    sideBy: 'by',
    sideDefaultClient: 'Client',
    sidePlatform: 'Services',
    sideFeatures: 'Features',
    sideTime: 'Timeline',
    sideEmail: 'Email',
    sideSelected: (n) => `${n} selected`,
    sideNotChosen: 'Not chosen yet',
    sideOptional: 'Optional',
    sideFeatureCount: (n) => `${n} features`,
    sideFreeConsult: 'Free initial chat',
    sideFreeSub: '& you keep a copy of the brief (.md).',
    sideSession: 'Discovery chat & brief',
    sideFree: 'Free',
    sideBudget: 'Est. Budget',
    trustTitle: 'Clear from day one',
    trust1: 'Cost and timeline agreed upfront.',
    trust2: 'You own 100% of the final work.',
    trust3: 'Direct reply within 24 hours.',
    errName: 'Please enter your name or business.',
    errEmailEmpty: 'Please enter an active email address.',
    errEmailInvalid: 'Please enter a valid email (e.g. name@email.com).',
    errWa: 'Please enter your WhatsApp number.',
    errProj: 'Please give your project a short name.',
    errProb: 'Please briefly describe what you need (at least 15 characters).',
    errService: 'Please select at least 1 service.',
    errTime: 'Please pick a target timeline.',
    errBudget: 'Please choose a budget range (or "Let\'s discuss").',
    errSend: 'Automatic sending failed. Please use the Email button below.',
    errNetwork: 'Could not reach the email server. Check your connection or use Email below.',
    services: [
      { id: 'company-profile', label: 'Business Website', description: 'Showcase your brand online.' },
      { id: 'web-app-custom', label: 'Custom Web App', description: 'Dashboards & daily operations.' },
      { id: 'mobile-app', label: 'Mobile App (Android & iOS)', description: 'Easy to use right on a phone.' },
      { id: 'ai-integration', label: 'Smart Assistant (AI)', description: 'Auto-reply & automate busywork.' },
      { id: 'ecommerce-pos', label: 'Online Store & POS', description: 'Sell products, stock & payments.' },
      { id: 'redesign-fix', label: 'Fix Existing Site / App', description: 'Refresh design or solve issues.' },
    ],
    features: [
      { id: 'auth-roles', label: 'Accounts & Login', description: 'Control who can sign in.' },
      { id: 'online-payment', label: 'Online Payments', description: 'Accept transfers, wallets, or QRIS.' },
      { id: 'notifications', label: 'Auto Messages', description: 'Send updates via WhatsApp or email.' },
      { id: 'data-export', label: 'Reports & Export', description: 'Save summaries as PDF or Excel.' },
      { id: 'third-party-api', label: 'Maps & Other Tools', description: 'Add location maps or shipping.' },
      { id: 'ai-features', label: 'Smart AI Features', description: 'Auto Q&A or image reading.' },
    ],
    timelines: [
      { id: 'urgent', label: 'Fast (< 1 month)', description: 'Focus on the essentials first.' },
      { id: 'normal', label: 'Normal (1–3 months)', description: 'Balanced pace for polished work.' },
      { id: 'flexible', label: 'Flexible (> 3 months)', description: 'Great for phased launches.' },
      { id: 'unsure', label: 'Not sure yet', description: 'We can plan the schedule together.' },
    ],
    budgets: [
      { id: 'under-5m', label: 'Under Rp5M', description: 'For simple websites or tweaks.' },
      { id: '5m-15m', label: 'Rp5 – 15M', description: 'For dynamic sites or first versions.' },
      { id: '15m-30m', label: 'Rp15 – 30M', description: 'For complete business apps.' },
      { id: 'above-30m', label: 'Above Rp30M', description: 'For larger systems & custom AI.' },
      { id: 'discuss', label: "Let's discuss", description: 'We can match your needs.' },
    ],
  },
};


import type { LangCode } from '../context/PortfolioContext';

export interface SiteTranslations {
  hero: {
    line1: string;
    line2: string;
    subtitle: string;
    mobileSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    cardLeftTitle1: string;
    cardLeftTitle2: string;
    cardLeftDesc1: string;
    cardLeftDesc2: string;
    cardRightTitle1: string;
    cardRightTitle2: string;
  };
  marquee: string[];
  bento: {
    note1: string;
    note2: string;
    heading1: string;
    heading2: string;
    body: string;
    seeMore: (n: number) => string;
    showLess: string;
  };
  clients: {
    heading1: string;
    heading2: string;
  };
  clientMap: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  services: {
    note1: string;
    note2: string;
    heading1: string;
    heading2: string;
    items: { title: string; quip: string }[];
  };
  techStack: {
    eyebrow: string;
    heading: string;
    caption: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    bodyStart: string;
    bodyMid1: string;
    bodyMid2: string;
    bodyEnd: string;
  };
  certificates: {
    title: string;
  };
  playground: {
    heading1: string;
    heading2: string;
    hint: string;
    tidyUp: string;
    shuffle: string;
  };
  contact: {
    note: string;
    heading: string;
    body: string;
    prdBtn: string;
  };
  footer: {
    row1: string[];
    row2: string[];
  };
}

export const TRANSLATIONS: Record<LangCode, SiteTranslations> = {
  en: {
    hero: {
      line1: 'Backend & AI',
      line2: 'built to ship.',
      subtitle:
        'Faiz Jihad Al Baihaqi — Informatics Engineering student building reliable APIs, applied AI, and modern web apps from Indramayu.',
      mobileSubtitle:
        'Faiz Jihad Al Baihaqi — building reliable APIs, applied AI, and modern web apps from Indramayu.',
      primaryCta: 'View work',
      secondaryCta: 'Email me',
      cardLeftTitle1: '47+ public',
      cardLeftTitle2: 'repositories.',
      cardLeftDesc1: 'Real production APIs',
      cardLeftDesc2: '& live web apps.',
      cardRightTitle1: 'Google Student',
      cardRightTitle2: 'Ambassador.',
    },
    marquee: [
      'BACKEND OOMPA LOOMPA',
      'ANNOYINGLY EFFECTIVE',
      'FASTAPI · LARAVEL · FLUTTER',
      'AI & RAG WORKFLOWS',
    ],
    bento: {
      note1: 'AND',
      note2: 'MY FOOD',
      heading1: 'Things That',
      heading2: 'Paid the Rent.',
      body: "I've made enough case studies to know I don't want to read another one. So I'm using bento boxes to show you the systems I've built, at a glance. Less explaining. More showing.",
      seeMore: (n) => `See more (${n})`,
      showLess: 'Show less',
    },
    clients: {
      heading1: 'Some of my',
      heading2: 'Clients.',
    },
    clientMap: {
      eyebrow: 'live signal map · click any city to launch a burst',
      heading: 'Client Reach.',
      body: 'Built from Indramayu, collaborating with clients, campuses, and hackathons across Indonesia and the United Kingdom.',
    },
    services: {
      note1: 'ONLY IF YOU REALLY',
      note2: 'WANT TO KNOW',
      heading1: 'Things I Keep',
      heading2: 'Getting Hired For.',
      items: [
        { title: 'BACKEND & API ARCHITECTURE', quip: 'When "just make an endpoint" turns into scale.' },
        { title: 'AI WORKFLOWS & RAG', quip: 'When repetitive work starts stealing engineering time.' },
        { title: 'FULL-STACK WEB SYSTEMS', quip: 'When templates stop fooling real users.' },
        { title: 'GRAPHIC SYSTEMS & BRANDING', quip: 'When "we need a logo" turns into an identity crisis.' },
        { title: 'MOBILE & REALTIME APPS', quip: 'When everything needs to sync before you blink.' },
        { title: 'DOCKER & CLOUD DEPLOYMENT', quip: 'When "it works on my laptop" stops being funny.' },
      ],
    },
    techStack: {
      eyebrow: 'interactive rack · brush, slide or click to flip',
      heading: 'Tech Stack.',
      caption: 'Hover or swipe along the rail — click any piece to inspect the stack in 3D.',
    },
    about: {
      eyebrow: 'the short version',
      heading: 'Who am I?',
      lead: "I'm Faiz Jihad Al Baihaqi — an Informatics Engineering student at Politeknik Negeri Indramayu obsessed with clean backend services, applied AI, and shipping software that actually works in production.",
      bodyStart: 'I interned as a Backend Developer at ',
      bodyMid1:
        ' building FastAPI REST services, databases, and Docker environments. On campus, I serve as ',
      bodyMid2: ' and GDG Polindra member. Previously Head of Media Branding at ',
      bodyEnd: '.',
    },
    certificates: {
      title: 'Licenses & Certificates.',
    },
    playground: {
      heading1: 'What I Do When',
      heading2: 'Nobody Needs a Logo.',
      hint: 'Move things around. Double-click for a closer look.',
      tidyUp: 'Tidy up',
      shuffle: 'Shuffle',
    },
    contact: {
      note: 'still scrolling? might as well say hi',
      heading: "Fine. I'll do it.",
      body: "I've debugged almost every kind of broken system I've ever touched. I'd happily debug and ship yours too.",
      prdBtn: 'Start Project Brief',
    },
    footer: {
      row1: ['BACKEND OOMPA LOOMPA', 'CLEAN COMPILATION', 'FASTAPI · DOCKER · AI'],
      row2: ['ANNOYINGLY EFFECTIVE', '47 PUBLIC REPOS', 'GOOGLE AMBASSADOR 2026'],
    },
  },
  id: {
    hero: {
      line1: 'Backend & AI',
      line2: 'siap dipakai.',
      subtitle:
        'Faiz Jihad Al Baihaqi — mahasiswa Teknik Informatika yang membangun API andal, AI terapan, dan web app modern dari Indramayu.',
      mobileSubtitle:
        'Faiz Jihad Al Baihaqi — membangun API andal, AI terapan, dan web app modern dari Indramayu.',
      primaryCta: 'Lihat karya',
      secondaryCta: 'Email saya',
      cardLeftTitle1: '47+ repositori',
      cardLeftTitle2: 'publik.',
      cardLeftDesc1: 'API produksi nyata',
      cardLeftDesc2: '& web app aktif.',
      cardRightTitle1: 'Google Student',
      cardRightTitle2: 'Ambassador.',
    },
    marquee: [
      'BACKEND DEVELOPER',
      'SIMPEL & EFEKTIF',
      'FASTAPI · LARAVEL · FLUTTER',
      'WORKFLOW AI & RAG',
    ],
    bento: {
      note1: 'KARYA',
      note2: 'PILIHAN',
      heading1: 'Proyek yang',
      heading2: 'Sudah Dibangun.',
      body: 'Daripada menulis studi kasus panjang yang jarang dibaca, semua sistem yang pernah saya bangun ditampilkan ringkas dalam bento grid. Sedikit penjelasan, langsung lihat hasilnya.',
      seeMore: (n) => `Lihat lainnya (${n})`,
      showLess: 'Tampilkan lebih sedikit',
    },
    clients: {
      heading1: 'Sebagian',
      heading2: 'Klien Saya.',
    },
    clientMap: {
      eyebrow: 'peta interaktif · klik kota mana saja untuk kirim sinyal',
      heading: 'Jangkauan Klien.',
      body: 'Berkarya dari Indramayu, berkolaborasi dengan klien, kampus, dan hackathon di Indonesia hingga Inggris.',
    },
    services: {
      note1: 'KALAU KAMU INGIN',
      note2: 'TAHU LAYANANNYA',
      heading1: 'Hal yang Sering',
      heading2: 'Dipercayakan.',
      items: [
        { title: 'ARSITEKTUR BACKEND & API', quip: 'Saat "buat satu endpoint" berkembang jadi sistem skala besar.' },
        { title: 'WORKFLOW AI & RAG', quip: 'Saat pekerjaan berulang mulai menyita waktu tim.' },
        { title: 'SISTEM WEB FULL-STACK', quip: 'Saat template biasa sudah tidak cukup untuk pengguna nyata.' },
        { title: 'DESAIN & BRANDING', quip: 'Saat "butuh logo" berubah jadi identitas visual utuh.' },
        { title: 'APLIKASI MOBILE & REALTIME', quip: 'Saat semua data harus sinkron dalam sekejap.' },
        { title: 'DOCKER & DEPLOYMENT CLOUD', quip: 'Saat "jalan di laptop saya" sudah tidak lagi lucu.' },
      ],
    },
    techStack: {
      eyebrow: 'rak interaktif · geser atau klik untuk melihat detail',
      heading: 'Teknologi.',
      caption: 'Arahkan atau geser sepanjang rak — klik item untuk melihat detailnya secara 3D.',
    },
    about: {
      eyebrow: 'versi singkat',
      heading: 'Siapa saya?',
      lead: 'Saya Faiz Jihad Al Baihaqi — mahasiswa Teknik Informatika di Politeknik Negeri Indramayu yang fokus pada backend bersih, AI terapan, dan produk yang benar-benar siap dipakai.',
      bodyStart: 'Saya pernah magang sebagai Backend Developer di ',
      bodyMid1:
        ' membangun layanan REST FastAPI, database, dan Docker. Di kampus, saya aktif sebagai ',
      bodyMid2: ' dan anggota GDG Polindra. Sebelumnya menjabat Head of Media Branding di ',
      bodyEnd: '.',
    },
    certificates: {
      title: 'Lisensi & Sertifikat.',
    },
    playground: {
      heading1: 'Hal yang Saya Buat',
      heading2: 'Di Waktu Senggang.',
      hint: 'Geser bebas. Klik dua kali untuk melihat lebih besar.',
      tidyUp: 'Rapikan',
      shuffle: 'Acak',
    },
    contact: {
      note: 'masih scroll sampai bawah? sapa saja',
      heading: 'Oke, saya bantu.',
      body: 'Hampir semua jenis sistem yang bermasalah pernah saya rapikan. Dengan senang hati saya bantu wujudkan proyek Anda juga.',
      prdBtn: 'Buat Ringkasan Proyek',
    },
    footer: {
      row1: ['BACKEND DEVELOPER', 'KODE RAPI & AMAN', 'FASTAPI · DOCKER · AI'],
      row2: ['SIMPEL & EFEKTIF', '47+ REPO PUBLIK', 'GOOGLE AMBASSADOR 2026'],
    },
  },
};


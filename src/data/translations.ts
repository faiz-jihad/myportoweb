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
        'Faiz Jihad Al Baihaqi. I write FastAPI backends, Laravel apps, and practical AI tools from Indramayu.',
      mobileSubtitle:
        'Faiz Jihad Al Baihaqi. FastAPI, Laravel, Flutter, and AI tools built in Indramayu.',
      primaryCta: 'See work',
      secondaryCta: 'Contact Faiz',
      cardLeftTitle1: '47+ public',
      cardLeftTitle2: 'repos on GitHub.',
      cardLeftDesc1: 'APIs, web apps,',
      cardLeftDesc2: 'and real deployments.',
      cardRightTitle1: 'Google Student',
      cardRightTitle2: 'Ambassador.',
    },
    marquee: [
      'BACKEND & API WORK',
      'SHIP FIRST, POLISH FAST',
      'FASTAPI · LARAVEL · FLUTTER',
      'RAG & AI TOOLS',
    ],
    bento: {
      note1: 'REAL',
      note2: 'BUILDS',
      heading1: 'Things I',
      heading2: 'Actually Shipped.',
      body: 'Nobody reads five-page case studies. Here are the apps, APIs, and client builds I shipped—straight to the screenshots.',
      seeMore: (n) => `Show ${n} more`,
      showLess: 'Show less',
    },
    clients: {
      heading1: 'People I',
      heading2: 'Built For.',
    },
    clientMap: {
      eyebrow: '7 cities · click a pin to send a ping',
      heading: 'Where Work Landed.',
      body: 'Coded from Indramayu for clients, campus teams, and hackathons across Indonesia and the UK.',
    },
    services: {
      note1: 'WHAT I',
      note2: 'TAKE ON',
      heading1: 'Things People',
      heading2: 'Hire Me To Build.',
      items: [
        { title: 'BACKEND & APIs', quip: 'FastAPI, Laravel, Postgres. Clean routes that do not fall over.' },
        { title: 'AI & RAG TOOLS', quip: 'Document chat, OCR, and Python pipelines that save hours of manual work.' },
        { title: 'WEB APPS', quip: 'Dashboards, booking sites, and internal tools built with React and TypeScript.' },
        { title: 'BRAND & GRAPHICS', quip: 'Logos, posters, and visual kits when your product still looks like a draft.' },
        { title: 'MOBILE APPS', quip: 'Flutter apps for Android and iOS hooked straight into your live database.' },
        { title: 'DOCKER & DEPLOY', quip: 'Containers, env configs, and Vercel/Supabase setups that run outside localhost.' },
      ],
    },
    techStack: {
      eyebrow: 'interactive rack · drag or click to flip',
      heading: 'Tools I Use.',
      caption: 'Slide along the rail. Click any piece to see what I actually use it for.',
    },
    about: {
      eyebrow: 'short intro',
      heading: 'Who is this?',
      lead: "I'm Faiz Jihad Al Baihaqi, an Informatics Engineering student at Politeknik Negeri Indramayu. I like simple backends, fast queries, and shipping apps people actually use.",
      bodyStart: 'I spent six months interning at ',
      bodyMid1:
        ' writing REST APIs, database schemas, and Docker setups. On campus, I serve as ',
      bodyMid2: ' and hang out at GDG Polindra. Before that, I led media and branding at ',
      bodyEnd: '.',
    },
    certificates: {
      title: '10 Certificates.',
    },
    playground: {
      heading1: 'Side Builds &',
      heading2: 'Random Drops.',
      hint: 'Drag the cards around. Double-click one to zoom in.',
      tidyUp: 'Tidy up',
      shuffle: 'Shuffle',
    },
    contact: {
      note: 'got an idea or a messy bug?',
      heading: "Let's build it.",
      body: 'Send me the problem in plain words. I usually reply within a day with a clear plan and honest timeline.',
      prdBtn: 'Fill project brief',
    },
    footer: {
      row1: ['FASTAPI · LARAVEL', '47+ GITHUB REPOS', 'SHIPPED FROM INDRAMAYU'],
      row2: ['DOCKER & SUPABASE', 'GOOGLE AMBASSADOR 2026', 'NO FLUFF JUST CODE'],
    },
  },
  id: {
    hero: {
      line1: 'Backend & AI',
      line2: 'siap jalan.',
      subtitle:
        'Faiz Jihad Al Baihaqi. Saya bikin backend FastAPI, web Laravel, dan tools AI dari Indramayu.',
      mobileSubtitle:
        'Faiz Jihad Al Baihaqi. Bikin API FastAPI, web Laravel, Flutter, dan tools AI dari Indramayu.',
      primaryCta: 'Lihat karya',
      secondaryCta: 'Hubungi Faiz',
      cardLeftTitle1: '47+ repo',
      cardLeftTitle2: 'di GitHub.',
      cardLeftDesc1: 'API, web app,',
      cardLeftDesc2: 'sampai proyek klien.',
      cardRightTitle1: 'Google Student',
      cardRightTitle2: 'Ambassador.',
    },
    marquee: [
      'BIKIN BACKEND & API',
      'JANGAN RIBET, LANGSUNG JALAN',
      'FASTAPI · LARAVEL · FLUTTER',
      'AI & RAG BUAT KERJA NYATA',
    ],
    bento: {
      note1: 'KARYA',
      note2: 'NYATA',
      heading1: 'Yang Sudah',
      heading2: 'Pernah Jadi.',
      body: 'Jarang ada yang betah baca studi kasus panjang. Di sini semua web, API, dan proyek klien langsung tampil biar gampang dicek.',
      seeMore: (n) => `Lihat ${n} lainnya`,
      showLess: 'Tutup sebagian',
    },
    clients: {
      heading1: 'Yang Pernah',
      heading2: 'Kerja Bareng.',
    },
    clientMap: {
      eyebrow: '7 kota · klik titik buat kirim sinyal',
      heading: 'Dari Mana Saja.',
      body: 'Dikerjakan dari Indramayu buat klien, tim kampus, dan hackathon di Indonesia sampai Inggris.',
    },
    services: {
      note1: 'YANG BISA',
      note2: 'SAYA BANTU',
      heading1: 'Kerjaan yang',
      heading2: 'Biasa Saya Pegang.',
      items: [
        { title: 'BACKEND & API', quip: 'FastAPI, Laravel, Postgres. Endpoint rapi dan nggak gampang tumbang.' },
        { title: 'TOOLS AI & RAG', quip: 'Chatbot dokumen, OCR, dan skrip Python buat pangkas kerja manual.' },
        { title: 'WEB APP & DASHBOARD', quip: 'Sistem booking, admin panel, atau website pakai React dan TypeScript.' },
        { title: 'LOGO & GRAFIS', quip: 'Bantu rapihin visual dan identitas brand biar nggak kelihatan mentah.' },
        { title: 'APLIKASI HP', quip: 'Aplikasi Flutter Android & iOS yang langsung nyambung ke database.' },
        { title: 'DOCKER & DEPLOY', quip: 'Setup container, env, sampai tayang di Vercel atau Supabase.' },
      ],
    },
    techStack: {
      eyebrow: 'rak interaktif · geser atau klik buat balik',
      heading: 'Alat Kerja.',
      caption: 'Geser sepanjang rak. Klik salah satu buat lihat biasa dipakai ngapain.',
    },
    about: {
      eyebrow: 'kenalan singkat',
      heading: 'Siapa ini?',
      lead: 'Saya Faiz Jihad Al Baihaqi, mahasiswa Teknik Informatika di Politeknik Negeri Indramayu. Suka ngulik backend yang simpel, query cepat, dan bikin aplikasi yang beneran dipakai orang.',
      bodyStart: 'Kemarin 6 bulan magang di ',
      bodyMid1:
        ' ngurusin REST API, skema database, sama Docker. Di kampus saya aktif jadi ',
      bodyMid2: ' dan ikut GDG Polindra. Sebelumnya sempat pegang media & branding di ',
      bodyEnd: '.',
    },
    certificates: {
      title: '10 Sertifikat.',
    },
    playground: {
      heading1: 'Eksperimen &',
      heading2: 'Arsip Sampingan.',
      hint: 'Geser aja kartunya. Klik dua kali buat lihat lebih besar.',
      tidyUp: 'Rapihin',
      shuffle: 'Acak',
    },
    contact: {
      note: 'punya ide atau sistem lagi bermasalah?',
      heading: 'Gas, kita bikin.',
      body: 'Ceritain aja masalahnya pakai bahasa santai. Biasanya saya bales dalam sehari bareng estimasi yang jujur.',
      prdBtn: 'Isi ringkasan proyek',
    },
    footer: {
      row1: ['FASTAPI · LARAVEL', '47+ REPO GITHUB', 'DARI INDRAMAYU'],
      row2: ['DOCKER & SUPABASE', 'GOOGLE AMBASSADOR 2026', 'BIKIN YANG KEPAKAI'],
    },
  },
};

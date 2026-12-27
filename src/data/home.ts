import type { ProcessStep } from "@/types/process";
import type { Localized } from "@/i18n/localized";

export type HomeWorld = {
  index: string;
  title: Localized<string>;
  body: Localized<string>;
  items: Localized<string[]>;
};

export type HomeCapability = {
  index: string;
  name: Localized<string>;
  desc: Localized<string>;
  anchor: string;
};

export const homeHero = {
  eyebrow: {
    id: "Website · Produk digital · Software custom",
    en: "Websites · Digital products · Custom software",
  },
  title: {
    id: "Bisnis Anda punya cara kerja sendiri. Softwarenya harus mengikuti.",
    en: "Your business has its own way of working. Your software should follow.",
  },
  support: {
    id: "AppVibe merancang dan membangun website yang dilihat pelanggan sampai sistem internal yang dipakai tim — dari company profile dan landing page hingga dashboard operasional dan CRM.",
    en: "AppVibe designs and builds everything from the website your customers see to the internal systems your team runs on — from company profiles and landing pages to operational dashboards and CRM.",
  },
  primary: { id: "Lihat Karya & Demo", en: "See Work & Demos" },
  secondary: {
    id: "Ceritakan proses bisnis Anda",
    en: "Tell us how your business works",
  },
  meta: {
    id: "Demo interaktif di setiap proyek · Konsultasi awal gratis",
    en: "Interactive demo on every project · Free first consultation",
  },
};

export const homeWorlds: HomeWorld[] = [
  {
    index: "01",
    title: { id: "Yang dilihat pelanggan", en: "What your customers see" },
    body: {
      id: "Halaman resmi yang membuat bisnis mudah dipercaya sejak klik pertama — jelas, cepat dibuka di HP, dan mengarah ke satu aksi.",
      en: "Official pages that earn trust from the first click — clear, fast on mobile, and built around one action.",
    },
    items: {
      id: [
        "Website bisnis & company profile",
        "Landing page campaign",
        "Portal & aplikasi pelanggan",
        "Produk digital & SaaS",
      ],
      en: [
        "Business & company profile websites",
        "Campaign landing pages",
        "Customer portals & apps",
        "Digital products & SaaS",
      ],
    },
  },
  {
    index: "02",
    title: { id: "Yang dipakai tim Anda", en: "What your team runs on" },
    body: {
      id: "Sistem internal yang mengikuti cara kerja tim — mencatat, mengingatkan, dan merapikan operasional tanpa spreadsheet berantakan.",
      en: "Internal systems that follow how your team works — recording, reminding, and tidying operations without messy spreadsheets.",
    },
    items: {
      id: [
        "Sistem operasional & workflow",
        "CRM & manajemen sales",
        "Data & reporting",
        "Integrasi & automation",
      ],
      en: [
        "Operational & workflow systems",
        "CRM & sales management",
        "Data & reporting",
        "Integrations & automation",
      ],
    },
  },
];

export const homeWorkHeader = {
  eyebrow: { id: "Karya pilihan", en: "Selected work" },
  title: { id: "Lihat dulu hasil kerjanya.", en: "Look at the work first." },
  desc: {
    id: "Setiap proyek bisa dibuka sebagai demo interaktif atau dibaca sebagai studi kasus — screenshot, alur, dan alasannya.",
    en: "Every project opens as an interactive demo or reads as a case study — screenshots, flows, and the reasoning behind them.",
  },
};

export const homeDeepDiveNote = {
  eyebrow: {
    id: "Bedah proyek · Platform klien produksi",
    en: "Project deep-dive · Production client platform",
  },
  note: {
    id: "Kampus Digital — Digicubes Indonesia × Mitra SR12 KHALIFA adalah platform produksi nyata di sr12inkubatorbisnis.com (37 tabel PostgreSQL, 3 proses PM2) — mencakup autentikasi ganda Better Auth & WhatsApp LOGIN/CONFIRM, 4 peran RBAC & 3 status akun, katalog grosir 5 jenjang dengan step-down RO otomatis, SR12 University LMS, KTP/KK AES-256-GCM, serta worker Baileys WA & Telegram outbox.",
    en: "Kampus Digital — Digicubes Indonesia × Mitra SR12 KHALIFA is a live production platform at sr12inkubatorbisnis.com (37 PostgreSQL tables, 3 PM2 processes) — covering dual Better Auth & WhatsApp LOGIN/CONFIRM auth, 4 RBAC roles & 3 account statuses, 5-tier wholesale with automatic step-down RO, SR12 University LMS, AES-256-GCM KTP/KK, and Baileys WA & Telegram outbox workers.",
  },
};

export const homeCapabilitiesHeader = {
  eyebrow: { id: "Kapabilitas", en: "Capabilities" },
  title: {
    id: "Satu studio untuk halaman publik dan sistem internal.",
    en: "One studio for public pages and internal systems.",
  },
  desc: {
    id: "Proyek bisa dimulai dari masalah bisnis, workflow yang berantakan, spreadsheet, koordinasi via chat, sebuah ide, atau sekadar kebutuhan website.",
    en: "A project can start from a business problem, a messy workflow, spreadsheets, chat-based coordination, an idea — or simply the need for a website.",
  },
};

export const homeCapabilities: { group: Localized<string>; items: HomeCapability[] }[] = [
  {
    group: { id: "Customer-facing", en: "Customer-facing" },
    items: [
      {
        index: "01",
        name: { id: "Website bisnis & company profile", en: "Business & company profile websites" },
        desc: {
          id: "Wajah resmi bisnis: layanan, portfolio, dan kontak dalam satu tempat yang rapi.",
          en: "The official face of the business: services, portfolio, and contact in one tidy place.",
        },
        anchor: "layanan-company-profile",
      },
      {
        index: "02",
        name: { id: "Landing page campaign", en: "Campaign landing pages" },
        desc: {
          id: "Satu halaman fokus untuk iklan, event, dan promosi — pengunjung diarahkan ke satu aksi.",
          en: "One focused page for ads, events, and promos — every visitor guided to a single action.",
        },
        anchor: "layanan-landing-page",
      },
      {
        index: "03",
        name: { id: "Aplikasi pelanggan & portal", en: "Customer apps & portals" },
        desc: {
          id: "Area pelanggan: booking, member, riwayat, dan layanan mandiri tanpa chat berulang.",
          en: "Customer areas: booking, membership, history, and self-service without repetitive chats.",
        },
        anchor: "layanan-dashboard",
      },
      {
        index: "04",
        name: { id: "Produk digital & SaaS", en: "Digital products & SaaS" },
        desc: {
          id: "Dari MVP sampai iterasi: produk yang bisa dipakai pelanggan dan dikembangkan bertahap.",
          en: "From MVP to iteration: products customers can use and you can extend in stages.",
        },
        anchor: "layanan-dashboard",
      },
    ],
  },
  {
    group: { id: "Internal & operasional", en: "Internal & operational" },
    items: [
      {
        index: "05",
        name: { id: "Sistem operasional & workflow", en: "Operational & workflow systems" },
        desc: {
          id: "Approval, inventaris, operasional lapangan — mengikuti proses yang sudah berjalan.",
          en: "Approvals, inventory, field operations — following the process you already run.",
        },
        anchor: "layanan-dashboard",
      },
      {
        index: "06",
        name: { id: "Manajemen customer & sales", en: "Customer & sales management" },
        desc: {
          id: "Lead tidak tercecer, follow-up terjadwal, dan pipeline terbaca dalam satu dashboard.",
          en: "No lost leads, scheduled follow-ups, and a readable pipeline in one dashboard.",
        },
        anchor: "layanan-dashboard",
      },
      {
        index: "07",
        name: { id: "Data perusahaan & reporting", en: "Company data & reporting" },
        desc: {
          id: "Dari catatan tersebar menjadi laporan ringkas untuk keputusan harian owner.",
          en: "From scattered notes to concise reports for the owner's daily decisions.",
        },
        anchor: "layanan-dashboard",
      },
      {
        index: "08",
        name: { id: "Integrasi & automation", en: "Integrations & automation" },
        desc: {
          id: "Website terhubung ke WhatsApp, payment, analytics, dan tools yang sudah dipakai.",
          en: "Websites connected to WhatsApp, payments, analytics, and the tools you already use.",
        },
        anchor: "layanan-automation",
      },
    ],
  },
];

export const homeProcessHeader = {
  eyebrow: { id: "Proses", en: "Process" },
  title: {
    id: "Empat langkah yang tenang dan transparan.",
    en: "Four calm, transparent steps.",
  },
  desc: {
    id: "Tanpa jargon teknis. Anda selalu tahu apa yang terjadi di setiap tahap — dan bisa mulai dari yang paling kecil.",
    en: "No technical jargon. You always know what happens at each stage — and you can start from the smallest piece.",
  },
};

/** Homepage summary of the full six-step `processSteps` shown on the services and about pages. */
export const homeProcessSteps: ProcessStep[] = [
  {
    id: "discovery",
    step: 1,
    title: { id: "Kenali kebutuhan", en: "Discovery" },
    description: {
      id: "Kami pahami bisnis, target pelanggan, dan tujuan utama website atau app yang ingin Anda bangun.",
      en: "We get to know your business, target customers, and the core goals of the website or app you want to build.",
    },
  },
  {
    id: "struktur-visual",
    step: 2,
    title: { id: "Struktur & gaya visual", en: "Structure & visual style" },
    description: {
      id: "Kami susun alur halaman dan isinya, lalu tentukan gaya visual yang sesuai dengan posisi bisnis Anda.",
      en: "We map out page flow and content, then set a visual style that fits how your business is positioned.",
    },
  },
  {
    id: "build",
    step: 3,
    title: { id: "Pengerjaan", en: "Build" },
    description: {
      id: "Website atau app dibuat nyaman dipakai di HP maupun laptop, siap ditinjau, dan mudah dikembangkan bertahap.",
      en: "Your website or app is built to work well on phones and laptops, ready to review and easy to extend in stages.",
    },
  },
  {
    id: "review-rilis",
    step: 4,
    title: { id: "Tinjau & rilis", en: "Review & launch" },
    description: {
      id: "Anda meninjau hasilnya, kami rapikan detailnya, lalu website siap dibagikan ke calon pelanggan.",
      en: "You review the result, we polish the details, and your site is ready to share with prospects.",
    },
  },
];

export const homeTrust = {
  eyebrow: { id: "Studio & founder", en: "Studio & founder" },
  title: {
    id: "Kenalan dengan Bima Putra Sena.",
    en: "Meet Bima Putra Sena.",
  },
  body: {
    id: "Bima Putra Sena, pendiri AppVibe Studio, memadukan enam tahun pengalaman digital marketing dengan pengembangan website dan software. Dari membantu klien meraih omzet miliaran rupiah hingga berkolaborasi dengan berbagai akademi, platform digital, dan jaringan bisnis di Indonesia — Anda berdiskusi langsung dengan orang yang merancang sekaligus membangun sistem Anda.",
    en: "AppVibe Studio founder Bima Putra Sena pairs six years of digital marketing experience with hands-on web and software engineering. From helping clients scale to billions of rupiah in revenue to collaborating with academies, digital platforms, and partner networks across Indonesia — you work directly with the builder behind every system.",
  },
  link: { id: "Kenali Bima dan AppVibe", en: "Get to know Bima and AppVibe" },
};

export const homeFinalCta = {
  title: { id: "Apa yang ingin Anda permudah di bisnis Anda?", en: "What would you like to make easier in your business?" },
  body: {
    id: "Mungkin Anda ingin calon pelanggan lebih mudah menghubungi Anda, atau tim tidak lagi mencatat pekerjaan di banyak tempat. Ceritakan situasinya lewat WhatsApp. Kami bantu menentukan langkah pertama, tanpa perlu menyiapkan brief teknis.",
    en: "Maybe you want customers to reach you more easily, or your team is tired of tracking work in multiple places. Tell us what’s happening on WhatsApp. We’ll help you find a first step, no technical brief needed.",
  },
  primary: { id: "Konsultasi lewat WhatsApp", en: "Chat with us on WhatsApp" },
  secondary: { id: "Lihat Karya & Demo", en: "See Work & Demos" },
};

export const projectStatusLabel: Record<string, Localized<string>> = {
  "company-profile": { id: "Studio Project", en: "Studio Project" },
  "webinar-landing": { id: "Studio Project", en: "Studio Project" },
  klinik: { id: "Studio Project", en: "Studio Project" },
  properti: { id: "Studio Project", en: "Studio Project" },
  littlestar: { id: "Studio Project", en: "Studio Project" },
  lakoku: { id: "Studio Project", en: "Studio Project" },
  "promotor-class": { id: "Studio Project", en: "Studio Project" },
  "zorro-rental": { id: "Studio Project", en: "Studio Project" },
  "fwk-leather": { id: "Studio Project", en: "Studio Project" },
  "digicubes-sr12": { id: "Client Project", en: "Client Project" },
  "nusantara-roastery-erp": { id: "Studio Project", en: "Studio Project" },
  "suryabeku-erp": { id: "Studio Project", en: "Studio Project" },
};

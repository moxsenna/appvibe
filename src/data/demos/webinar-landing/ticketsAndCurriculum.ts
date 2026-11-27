import type { Localized } from "@/i18n/localized";

export type TicketTierId = "free" | "vip" | "corporate";

export type TicketTier = {
  id: TicketTierId;
  name: Localized<string>;
  priceIdr: number;
  priceLabel: Localized<string>;
  badge?: Localized<string>;
  subtitle: Localized<string>;
  perks: Localized<string[]>;
};

export const ticketTiers: TicketTier[] = [
  {
    id: "free",
    name: { id: "Gratis Live", en: "Free Live Pass" },
    priceIdr: 0,
    priceLabel: { id: "Rp 0 (Gratis)", en: "IDR 0 (Free)" },
    subtitle: {
      id: "Untuk peserta individu yang ingin mengikuti sesi live secara langsung.",
      en: "For individual attendees joining the live interactive session.",
    },
    perks: {
      id: [
        "Akses penuh sesi live Zoom 2,5 jam",
        "Sesi Q&A terbuka bersama pembicara",
        "Ringkasan slide materi (PDF)",
      ],
      en: [
        "Full access to the 2.5-hour live Zoom session",
        "Live open Q&A with speakers",
        "Summary slide deck (PDF)",
      ],
    },
  },
  {
    id: "vip",
    name: { id: "VIP Rekaman & Template", en: "VIP Replay & Templates" },
    priceIdr: 149_000,
    priceLabel: { id: "Rp 149.000", en: "IDR 149,000" },
    badge: { id: "Paling Dipilih", en: "Most Popular" },
    subtitle: {
      id: "Akses rekaman HD seumur hidup plus pustaka prompt & template siap pakai.",
      en: "Lifetime HD replay access plus ready-to-use business prompt & SOP kits.",
    },
    perks: {
      id: [
        "Semua fasilitas tiket Gratis Live",
        "Rekaman video HD + transkrip lengkap (akses seumur hidup)",
        "25 Prompt & SOP AI Bisnis siap salin (Notion & Google Sheets)",
        "E-Sertifikat partisipasi resmi EdukaDigital",
      ],
      en: [
        "Everything in Free Live Pass",
        "Lifetime HD video replay + full transcript",
        "25 copy-ready Business AI Prompts & SOPs (Notion & Sheets)",
        "Official EdukaDigital E-Certificate",
      ],
    },
  },
  {
    id: "corporate",
    name: { id: "Corporate Team (5 Kursi)", en: "Corporate Team (5 Seats)" },
    priceIdr: 590_000,
    priceLabel: { id: "Rp 590.000", en: "IDR 590,000" },
    badge: { id: "Hemat 20%", en: "Save 20%" },
    subtitle: {
      id: "Untuk tim operasional, marketing, dan sales perusahaan yang belajar bersama.",
      en: "For operations, marketing, and sales teams adopting AI together.",
    },
    perks: {
      id: [
        "5 kursi peserta untuk 1 perusahaan / tim",
        "Semua fasilitas VIP Rekaman & Template untuk 5 akun",
        "1 sesi klinik implementasi privat 30 menit pasca-kelas",
        "Invoice & kwitansi resmi perusahaan (reimburse-ready)",
      ],
      en: [
        "5 attendee seats for one company or team",
        "Full VIP Replay & Templates access for all 5 seats",
        "One 30-minute private post-class implementation clinic",
        "Official corporate invoice & receipt",
      ],
    },
  },
];

export type MasterclassModule = {
  number: string;
  duration: Localized<string>;
  title: Localized<string>;
  tools: string[];
  summary: Localized<string>;
  output: Localized<string>;
};

export const masterclassModules: MasterclassModule[] = [
  {
    number: "01",
    duration: { id: "25 menit", en: "25 min" },
    title: {
      id: "Peta Implementasi AI Bisnis: Memilih Proses yang Layak Diotomasi Lebih Dulu",
      en: "Business AI Mapping: Picking High-ROI Workflows First",
    },
    tools: ["Audit Matrix", "ChatGPT", "Claude"],
    summary: {
      id: "Cara mengevaluasi pekerjaan harian tim (admin, CS, marketing) agar tidak terjebak sekadar mencoba tools tanpa dampak waktu kerja.",
      en: "How to score daily team tasks across admin, support, and marketing so you automate high-leverage steps instead of chasing hype.",
    },
    output: {
      id: "Output: Skor prioritas 3 proses pertama di bisnis Anda.",
      en: "Output: Priority scorecard for your top 3 workflows.",
    },
  },
  {
    number: "02",
    duration: { id: "30 menit", en: "30 min" },
    title: {
      id: "Menyusun SOP & Onboarding Staf Baru 5× Lebih Cepat dengan Prompt Berbasis Konteks",
      en: "Drafting Usable SOPs & Staff Onboarding 5× Faster with Context Prompts",
    },
    tools: ["Claude Projects", "Notion", "SOP Framework"],
    summary: {
      id: "Teknik mengubah rekaman briefing suara atau catatan rapat menjadi dokumen SOP langkah-demi-langkah dan checklist harian staf.",
      en: "Turn messy voice memos or meeting notes into clear step-by-step SOPs and daily frontline checklists.",
    },
    output: {
      id: "Output: 1 dokumen SOP lengkap siap uji ke tim.",
      en: "Output: One complete team-ready SOP document.",
    },
  },
  {
    number: "03",
    duration: { id: "25 menit", en: "25 min" },
    title: {
      id: "Mesin Konten & Copywriting Multi-Channel yang Menjaga Suara Brand",
      en: "Multi-Channel Content & Copy System That Preserves Brand Voice",
    },
    tools: ["Brand Voice Guide", "Prompt Library", "Canva"],
    summary: {
      id: "Mengubah satu studi kasus klien menjadi konten IG carousel, artikel blog, dan skrip follow-up WhatsApp tanpa terdengar seperti robot.",
      en: "Repurpose one client case study into social carousels, blog posts, and WhatsApp scripts without sounding robotic.",
    },
    output: {
      id: "Output: Kalender konten 2 minggu + brand voice prompt.",
      en: "Output: 2-week content pack + brand voice prompt.",
    },
  },
  {
    number: "04",
    duration: { id: "25 menit", en: "25 min" },
    title: {
      id: "Asisten Riset Penawaran B2B & Ringkasan Meeting Otomatis",
      en: "B2B Proposal Research Assistant & Automated Meeting Briefs",
    },
    tools: ["Perplexity", "Meeting Summarizer", "Google Docs"],
    summary: {
      id: "Menyiapkan riset calon klien sebelum meeting dalam 10 menit dan mengubah transkrip diskusi menjadi action plan terukur.",
      en: "Prepare prospect briefs in 10 minutes before calls and turn meeting transcripts into assigned action lists.",
    },
    output: {
      id: "Output: Template proposal eksekutif & notulen otomatis.",
      en: "Output: Executive proposal template & auto-minutes.",
    },
  },
  {
    number: "05",
    duration: { id: "20 menit", en: "20 min" },
    title: {
      id: "Pipeline Follow-Up WhatsApp & Rekap Lead Tanpa Biaya Software Mahal",
      en: "WhatsApp Follow-Up Workflows & Lead Summaries Without Heavy Tools",
    },
    tools: ["Google Sheets", "Apps Script", "WhatsApp Templates"],
    summary: {
      id: "Mendesain alur penjadwalan follow-up H+1/H+3/H+7 dan draf balasan personalisasi untuk meningkatkan konversi penawaran.",
      en: "Design Day-1, Day-3, and Day-7 follow-up cadences with personalized response drafts to lift proposal close rates.",
    },
    output: {
      id: "Output: Sheet pelacak lead + 6 skrip balasan.",
      en: "Output: Lead tracker sheet + 6 reply scripts.",
    },
  },
  {
    number: "06",
    duration: { id: "25 menit", en: "25 min" },
    title: {
      id: "Live Bedah Kasus Peserta & Q&A Terbuka",
      en: "Live Participant Case Clinic & Open Q&A",
    },
    tools: ["Live Demo", "Q&A"],
    summary: {
      id: "Pembicara membedah langsung 2 bisnis peserta secara live untuk merancang alur kerja AI yang aman, akurat, dan siap dijalankan Senin depan.",
      en: "Speakers dissect two attendee businesses live to blueprint practical AI workflows ready for Monday morning.",
    },
    output: {
      id: "Output: Rencana aksi 14 hari pasca-masterclass.",
      en: "Output: 14-day post-masterclass action plan.",
    },
  },
];

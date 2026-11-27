import type { Localized } from "@/i18n/localized";

export type Benefit = {
  title: Localized<string>;
  description: Localized<string>;
  bringHome: Localized<string>;
};

export const benefits: Benefit[] = [
  {
    title: {
      id: "Matriks Prioritas Otomasi Bisnis",
      en: "Business Automation Priority Matrix",
    },
    description: {
      id: "Kerangka skoring untuk menilai proses admin, CS, dan marketing mana yang menghasilkan penghematan waktu terbesar di minggu pertama.",
      en: "A scoring rubric to pinpoint which admin, support, and marketing tasks yield immediate weekly time savings.",
    },
    bringHome: {
      id: "3 proses prioritas siap dieksekusi Senin pagi",
      en: "Top 3 workflows ready for Monday morning",
    },
  },
  {
    title: {
      id: "Mesin Penyusun SOP dari Catatan Suara",
      en: "Voice-to-SOP Generation System",
    },
    description: {
      id: "Prompt terstruktur berbasis konteks untuk menyulap rekaman briefing rapat atau memo suara menjadi dokumen SOP lengkap dan checklist staf.",
      en: "Context-anchored prompts that convert rough voice memos or meeting notes into complete step-by-step SOPs.",
    },
    bringHome: {
      id: "1 dokumen SOP tim selesai langsung di sesi",
      en: "1 team-ready SOP built live during class",
    },
  },
  {
    title: {
      id: "Sistem Brand Voice Multi-Channel",
      en: "Multi-Channel Brand Voice Kit",
    },
    description: {
      id: "Cara mengunci gaya bahasa perusahaan ke dalam prompt library agar konten IG, artikel, dan balasan CS tidak terdengar kaku seperti robot.",
      en: "How to codify your company tone into a reusable prompt library so social posts, blogs, and replies sound unmistakably human.",
    },
    bringHome: {
      id: "Kalender konten 2 minggu + guardrails brand",
      en: "2-week content pack + brand guardrails",
    },
  },
  {
    title: {
      id: "Asisten Riset & Proposal B2B 10 Menit",
      en: "10-Minute B2B Research & Proposal Brief",
    },
    description: {
      id: "Alur riset calon klien sebelum meeting menggunakan Perplexity dan ringkasan transkrip otomatis menjadi daftar tindak lanjut terukur.",
      en: "Pre-call prospect research with Perplexity paired with automated transcript-to-action-item synthesis.",
    },
    bringHome: {
      id: "Template proposal eksekutif & notulen otomatis",
      en: "Executive proposal template & auto-minutes",
    },
  },
  {
    title: {
      id: "Pipeline Follow-Up WhatsApp Tanpa CRM Mahal",
      en: "Zero-Bloat WhatsApp Follow-Up Pipeline",
    },
    description: {
      id: "Desain sheet pelacak lead dengan cadencing H+1, H+3, dan H+7 serta draf pesan personalisasi yang mudah dijalankan staf sales.",
      en: "A lean Google Sheets lead tracker with Day-1, Day-3, and Day-7 follow-up scripts your sales reps can run immediately.",
    },
    bringHome: {
      id: "Sheet pelacak lead + 6 skrip balasan siap salin",
      en: "Lead tracker sheet + 6 copy-ready scripts",
    },
  },
  {
    title: {
      id: "Blueprint Rencana Aksi 14 Hari",
      en: "14-Day Team Implementation Blueprint",
    },
    description: {
      id: "Panduan bertahap memperkenalkan alur kerja AI kepada tim non-teknis tanpa resistensi dan tetap menjaga akurasi data bisnis.",
      en: "A staged rollout guide to onboard non-technical staff onto AI workflows with clear human review checkpoints.",
    },
    bringHome: {
      id: "Roadmap implementasi tim minggu 1 & 2",
      en: "Week 1 & Week 2 rollout checklist",
    },
  },
];

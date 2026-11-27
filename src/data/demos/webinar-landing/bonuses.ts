import type { Localized } from "@/i18n/localized";

export type Bonus = {
  title: Localized<string>;
  description: Localized<string>;
  format: Localized<string>;
  highlight?: Localized<string>;
};

export const bonuses: Bonus[] = [
  {
    title: {
      id: "Pustaka 25 Prompt & SOP AI Bisnis",
      en: "25 Business AI Prompts & SOP Library",
    },
    description: {
      id: "Kumpulan prompt siap salin untuk penyusunan SOP divisi, balasan komplain CS, ringkasan rapat, hingga draf penawaran B2B.",
      en: "Copy-ready prompts for departmental SOPs, support escalations, meeting briefs, and B2B proposal drafts.",
    },
    format: { id: "Notion + Google Docs", en: "Notion + Google Docs" },
    highlight: { id: "Paket VIP & Corporate", en: "VIP & Corporate" },
  },
  {
    title: {
      id: "Template Pelacak Lead & Follow-Up WhatsApp",
      en: "WhatsApp Lead Tracker & Follow-Up Sheet",
    },
    description: {
      id: "Spreadsheet siap pakai dengan status pipeline, pengingat otomatis H+1/H+3/H+7, dan 6 skrip balasan yang menjaga konversi.",
      en: "Ready-to-run spreadsheet with pipeline stages, Day-1/3/7 reminders, and 6 high-converting reply scripts.",
    },
    format: { id: "Google Sheets", en: "Google Sheets" },
    highlight: { id: "Siap pakai Senin", en: "Monday-ready" },
  },
  {
    title: {
      id: "Kanvas Audit Proses Otomasi Tim",
      en: "Team Workflow Automation Audit Canvas",
    },
    description: {
      id: "Matriks evaluasi 15 menit untuk menentukan pekerjaan tim mana yang paling menghemat jam kerja jika dibantu AI lebih dulu.",
      en: "A 15-minute scoring matrix to rank which recurring team tasks save the most hours when automated first.",
    },
    format: { id: "PDF + Sheet Interaktif", en: "PDF + Interactive Sheet" },
  },
  {
    title: {
      id: "Slide Ringkasan & Rekaman HD Seumur Hidup",
      en: "Executive Slide Deck & Lifetime HD Replay",
    },
    description: {
      id: "Peserta Gratis mendapat ringkasan slide PDF; peserta VIP & Corporate mendapat video rekaman HD + transkrip lengkap untuk dipelajari ulang tim.",
      en: "Free passes include the PDF summary deck; VIP & Corporate passes unlock lifetime HD video replay and full transcripts.",
    },
    format: { id: "PDF / Video HD", en: "PDF / HD Video" },
  },
];

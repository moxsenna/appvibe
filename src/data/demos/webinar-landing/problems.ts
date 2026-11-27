import type { Localized } from "@/i18n/localized";

export type Problem = {
  title: Localized<string>;
  description: Localized<string>;
  metric: Localized<string>;
};

export const problems: Problem[] = [
  {
    title: {
      id: "Tim sudah coba ChatGPT, tapi hasilnya tetap generik",
      en: "Your team tried ChatGPT, yet outputs still sound generic",
    },
    description: {
      id: "Tanpa struktur konteks bisnis dan guardrail gaya bahasa, AI hanya menghasilkan teks kaku yang justru memakan waktu edit ulang.",
      en: "Without structured business context and tone guardrails, AI produces stiff drafts that take longer to rewrite than writing from scratch.",
    },
    metric: { id: "Revisi 3× lebih lama", en: "3× slower editing" },
  },
  {
    title: {
      id: "SOP & onboarding staf baru masih mengandalkan ingatan lisan",
      en: "SOPs and staff onboarding still rely on verbal handoffs",
    },
    description: {
      id: "Setiap kali ada staf baru masuk atau pindah divisi, founder harus mengulang penjelasan yang sama berjam-jam.",
      en: "Every time a new hire joins, founders repeat the same verbal walkthroughs for hours instead of handing over a living playbook.",
    },
    metric: { id: "4–6 jam/minggu terbuang", en: "4–6 hrs/week lost" },
  },
  {
    title: {
      id: "Follow-up lead di WhatsApp sering kelewat saat jam sibuk",
      en: "WhatsApp lead follow-ups slip through during peak hours",
    },
    description: {
      id: "Calon klien yang sudah tanya harga tidak ter-tracking rapi, sehingga konversi bocor tanpa software CRM mahal.",
      en: "Warm inquiries go cold because there is no lightweight tracking sheet or structured H+1/H+3 reply cadence.",
    },
    metric: { id: "Konversi bocor", en: "Leaked pipeline" },
  },
  {
    title: {
      id: "Riset calon klien & penyusunan proposal B2B memakan setengah hari",
      en: "Prospect research and B2B proposal prep eat half a workday",
    },
    description: {
      id: "Menyiapkan brief meeting, merangkum transkrip panggilan, dan menyusun penawaran personal sering menumpuk sampai malam.",
      en: "Pre-call research, meeting notes, and tailored proposal drafts pile up after hours when done manually.",
    },
    metric: { id: "3 jam per proposal", en: "3 hrs per proposal" },
  },
  {
    title: {
      id: "Takut langganan banyak AI tools tapi tidak terintegrasi ke alur kerja",
      en: "Paying for multiple AI subscriptions that never stick in daily work",
    },
    description: {
      id: "Banyak tim membeli lisensi berbayar sebelum memetakan proses mana yang benar-benar layak diotomasi lebih dulu.",
      en: "Teams buy tool seats before scoring which operational bottlenecks actually deliver measurable time savings.",
    },
    metric: { id: "Biaya tool mubazir", en: "Wasted SaaS spend" },
  },
];

import type { Localized } from "@/i18n/localized";

export type AgendaItem = {
  number: string;
  title: Localized<string>;
  description: Localized<string>;
  duration: Localized<string>;
  timestamp: string;
  type: "session" | "qna" | "break";
};

export const agenda: AgendaItem[] = [
  {
    number: "01",
    timestamp: "19:00 WIB",
    title: {
      id: "Peta Implementasi AI Bisnis & Audit ROI",
      en: "Business AI Mapping & High-ROI Audit",
    },
    description: {
      id: "Menilai tugas admin, CS, dan marketing yang paling layak diotomasi lebih dulu agar langsung menghemat jam kerja.",
      en: "Scoring admin, support, and marketing tasks so you automate the highest-leverage bottlenecks first.",
    },
    duration: { id: "25 menit", en: "25 min" },
    type: "session",
  },
  {
    number: "02",
    timestamp: "19:25 WIB",
    title: {
      id: "Live Build: Menyusun SOP & Onboarding Staf 5× Lebih Cepat",
      en: "Live Build: Drafting SOPs & Onboarding 5× Faster",
    },
    description: {
      id: "Demo langsung mengubah rekaman memo suara atau catatan rapat menjadi SOP langkah-demi-langkah dan checklist staf.",
      en: "Live walkthrough turning rough voice notes and meeting transcripts into structured team SOPs and checklists.",
    },
    duration: { id: "30 menit", en: "30 min" },
    type: "session",
  },
  {
    number: "03",
    timestamp: "19:55 WIB",
    title: {
      id: "Mesin Konten Multi-Channel & Guardrail Brand Voice",
      en: "Multi-Channel Content System & Brand Voice Guardrails",
    },
    description: {
      id: "Mengubah satu studi kasus klien menjadi aset IG, artikel, dan skrip WhatsApp yang tetap terdengar natural dan konsisten.",
      en: "Turning one client case into social carousels, blog drafts, and WhatsApp scripts without robotic AI tone.",
    },
    duration: { id: "25 menit", en: "25 min" },
    type: "session",
  },
  {
    number: "04",
    timestamp: "20:20 WIB",
    title: {
      id: "Asisten Riset Proposal B2B & Ringkasan Meeting Otomatis",
      en: "B2B Proposal Research & Automated Meeting Briefs",
    },
    description: {
      id: "Menyiapkan riset calon klien dalam 10 menit dan mengekstrak transkrip panggilan menjadi rencana kerja terukur.",
      en: "Preparing prospect briefs in 10 minutes before calls and turning transcripts into assigned action plans.",
    },
    duration: { id: "25 menit", en: "25 min" },
    type: "session",
  },
  {
    number: "05",
    timestamp: "20:45 WIB",
    title: {
      id: "Pipeline Follow-Up WhatsApp Tanpa Biaya CRM Mahal",
      en: "WhatsApp Follow-Up Pipeline Without Heavy CRM Cost",
    },
    description: {
      id: "Struktur Google Sheets pelacak lead dan skrip follow-up H+1/H+3/H+7 untuk mendongkrak konversi penawaran.",
      en: "Lean Google Sheets lead tracking and Day-1/3/7 follow-up scripts built for immediate sales execution.",
    },
    duration: { id: "20 menit", en: "20 min" },
    type: "session",
  },
  {
    number: "06",
    timestamp: "21:05 WIB",
    title: {
      id: "Live Bedah Kasus Peserta & Q&A Terbuka",
      en: "Live Participant Case Clinic & Open Q&A",
    },
    description: {
      id: "Alif & Dina membedah langsung 2 alur kerja bisnis peserta dan membuka tanya jawab langsung sampai 21.30 WIB.",
      en: "Alif & Dina dissect two live attendee business workflows and host open Q&A until 9:30 PM WIB.",
    },
    duration: { id: "25 menit", en: "25 min" },
    type: "qna",
  },
];

import type { Localized } from "@/i18n/localized";

export type Persona = {
  title: Localized<string>;
  description: Localized<string>;
  focus: Localized<string>;
};

export const whoIsThisFor: Persona[] = [
  {
    title: {
      id: "Pemilik Bisnis & Founder UMKM Jasa",
      en: "Business Owners & Service SME Founders",
    },
    description: {
      id: "Ingin melepas ketergantungan operasional harian pada diri sendiri dengan menyusun SOP, asisten admin, dan kontrol kualitas berbasis AI.",
      en: "Ready to reduce daily operational bottlenecks by systemizing SOPs, admin checklists, and quality control with AI.",
    },
    focus: { id: "Otomasi SOP & Delegasi", en: "SOP & Delegation Systems" },
  },
  {
    title: {
      id: "Manajer Operasional, HR & Admin",
      en: "Operations, HR & Admin Managers",
    },
    description: {
      id: "Butuh alur praktis mengubah rekaman briefing menjadi dokumentasi kerja, checklist onboarding, dan notulen rapat dalam hitungan menit.",
      en: "Need a reliable workflow to turn voice briefings into work docs, onboarding checklists, and minutes in minutes.",
    },
    focus: { id: "Dokumentasi 5× Lebih Cepat", en: "5× Faster Documentation" },
  },
  {
    title: {
      id: "Marketing, Content & Sales Lead",
      en: "Marketing, Content & Sales Leads",
    },
    description: {
      id: "Ingin memproduksi konten multi-channel yang tetap menjaga karakter brand sekaligus membangun pipeline follow-up WhatsApp yang konsisten.",
      en: "Want multi-channel content that keeps your brand voice intact alongside a disciplined WhatsApp follow-up pipeline.",
    },
    focus: { id: "Konten & Konversi WA", en: "Content & WA Conversion" },
  },
  {
    title: {
      id: "Konsultan, Agensi & Profesional Independen",
      en: "Consultants, Agencies & Independent Pros",
    },
    description: {
      id: "Mencari sistem riset prospek 10 menit dan kerangka proposal eksekutif agar kapasitas melayani klien meningkat tanpa tambah jam lembur.",
      en: "Looking for 10-minute prospect research and executive proposal templates to serve more clients without late nights.",
    },
    focus: { id: "Riset & Proposal B2B", en: "B2B Research & Proposals" },
  },
];

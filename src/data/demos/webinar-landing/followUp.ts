import type { Localized } from "@/i18n/localized";

export type FollowUpStep = {
  number: string;
  title: Localized<string>;
  timing: Localized<string>;
  description: Localized<string>;
};

export const followUpSteps: FollowUpStep[] = [
  {
    number: "01",
    title: {
      id: "Pilih tier tiket & terbitkan E-Ticket instan",
      en: "Select ticket tier & issue instant E-Ticket",
    },
    timing: { id: "Real-time", en: "Real-time" },
    description: {
      id: "Pilih Gratis Live, VIP, atau Corporate Team, lengkapi data peserta termasuk domisili, dan kode E-Ticket SKP-AI langsung muncul di layar.",
      en: "Pick Free Live, VIP, or Corporate Team, complete attendee details including city, and receive your instant SKP-AI E-Ticket code.",
    },
  },
  {
    number: "02",
    title: {
      id: "Konfirmasi slot & invoice via WhatsApp",
      en: "Confirm seat & invoice via WhatsApp",
    },
    timing: { id: "< 15 menit", en: "< 15 min" },
    description: {
      id: "Klik tombol konfirmasi WhatsApp dengan pesan terisi otomatis. Untuk VIP & Corporate, panitia mengirimkan detail pembayaran dan invoice resmi.",
      en: "Click the pre-filled WhatsApp confirmation button. For VIP & Corporate tiers, our team shares payment instructions and an official invoice.",
    },
  },
  {
    number: "03",
    title: {
      id: "Pengiriman link Zoom & Kanvas Audit",
      en: "Zoom link & Audit Canvas delivery",
    },
    timing: {
      id: "H-1 · Jumat 12.00 WIB",
      en: "D-1 · Fri 12:00 PM WIB",
    },
    description: {
      id: "Link ruang Zoom, rundown 6 sesi, dan Kanvas Audit Otomasi dikirim agar Anda bisa menyiapkan 1–2 studi kasus tim sebelum kelas dimulai.",
      en: "Your Zoom link, 6-module rundown, and Automation Audit Canvas arrive so you can prepare 1–2 team workflows ahead of class.",
    },
  },
  {
    number: "04",
    title: {
      id: "Pengingat 60 menit sebelum panggung dibuka",
      en: "60-minute pre-stage reminder",
    },
    timing: {
      id: "Sabtu · 18.00 WIB",
      en: "Saturday · 6:00 PM WIB",
    },
    description: {
      id: "Notifikasi singkat via WhatsApp lengkap dengan link ruang Zoom langsung dan panduan teknis singkat.",
      en: "A concise WhatsApp reminder with your direct Zoom room link and quick audio/workspace setup notes.",
    },
  },
  {
    number: "05",
    title: {
      id: "Sesi Live Masterclass & Bedah Kasus",
      en: "Live Masterclass & Case Clinic",
    },
    timing: {
      id: "Sabtu · 19.00–21.30 WIB",
      en: "Saturday · 7:00–9:30 PM WIB",
    },
    description: {
      id: "2,5 jam praktik langsung bersama Alif Pratama dan Dina Kartika membedah SOP, konten brand voice, pipeline WhatsApp, dan Q&A terbuka.",
      en: "2.5 hours of live walkthroughs with Alif Pratama and Dina Kartika covering SOPs, brand voice, WhatsApp pipelines, and open Q&A.",
    },
  },
  {
    number: "06",
    title: {
      id: "Distribusi Rekaman HD & Pustaka 25 Prompt",
      en: "HD Replay & 25-Prompt Library unlock",
    },
    timing: {
      id: "H+1 · Minggu 10.00 WIB",
      en: "D+1 · Sun 10:00 AM WIB",
    },
    description: {
      id: "Ringkasan slide PDF dikirim ke seluruh peserta; rekaman HD, transkrip, Notion prompt kit, dan jadwal klinik tim dibuka untuk VIP & Corporate.",
      en: "Summary slides go to all attendees; HD replay, full transcripts, Notion prompt kit, and team clinic scheduling unlock for VIP & Corporate.",
    },
  },
];

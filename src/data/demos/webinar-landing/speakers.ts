import type { Localized } from "@/i18n/localized";

export type Speaker = {
  initials: string;
  name: string;
  image: string;
  role: Localized<string>;
  credential: Localized<string>;
  sessionTitle: Localized<string>;
  sessionSlot: Localized<string>;
  bio: Localized<string>;
  expertise: Localized<string[]>;
  color: string;
};

export const speakers: Speaker[] = [
  {
    initials: "AP",
    name: "Alif Pratama",
    image: "/images/demo/speaker-alif.webp",
    role: {
      id: "AI Workflow Architect · SkillPath Studio",
      en: "AI Workflow Architect · SkillPath Studio",
    },
    credential: {
      id: "7+ tahun di EdTech & otomasi operasional untuk 1.200+ praktisi",
      en: "7+ years in EdTech & ops automation across 1,200+ practitioners",
    },
    sessionTitle: {
      id: "Arsitektur Prompt SOP, Riset Penawaran & Pipeline WhatsApp",
      en: "SOP Prompt Architecture, Proposal Research & WhatsApp Pipelines",
    },
    sessionSlot: {
      id: "19.00 – 20.15 WIB · Live Build",
      en: "19:00 – 20:15 WIB · Live Build",
    },
    bio: {
      id: "Praktisi sistem kerja berbasis AI yang membantu UMKM jasa dan tim produk memangkas pekerjaan repetitif hingga 8 jam per minggu tanpa coding.",
      en: "AI systems practitioner helping Indonesian service SMEs and product teams cut repetitive admin work by up to 8 hours weekly with zero code.",
    },
    expertise: {
      id: ["Claude & Prompt Ops", "Pipeline Sheets", "Otomasi Penjualan"],
      en: ["Claude & Prompt Ops", "Sheets Pipelines", "Sales Automation"],
    },
    color: "#18181B",
  },
  {
    initials: "DK",
    name: "Dina Kartika",
    image: "/images/demo/speaker-dina.webp",
    role: {
      id: "Operations & Adoption Lead",
      en: "Operations & Adoption Lead",
    },
    credential: {
      id: "10 tahun mendampingi adopsi sistem kerja tim & manajemen perubahan",
      en: "10 years coaching teams through workflow design and adoption",
    },
    sessionTitle: {
      id: "Menjaga Kualitas Brand Voice & Adopsi AI Tim Tanpa Gesekan",
      en: "Preserving Brand Voice & Zero-Friction Team AI Adoption",
    },
    sessionSlot: {
      id: "20.15 – 21.30 WIB · Clinic & Q&A",
      en: "20:15 – 21:30 WIB · Clinic & Q&A",
    },
    bio: {
      id: "Mantan konselor dan learning coach dengan 10 tahun pengalaman merancang kerangka adopsi kebiasaan baru agar tim non-teknis benar-benar memakai SOP yang dibuat.",
      en: "Former counselor and learning coach with 10 years designing team adoption frameworks so non-technical staff actually run the workflows you build.",
    },
    expertise: {
      id: ["Adopsi Tim Non-Teknis", "Brand Voice System", "Live Case Clinic"],
      en: ["Team AI Adoption", "Brand Voice System", "Live Case Clinic"],
    },
    color: "#18181B",
  },
];

import type { Localized } from "@/i18n/localized";

export type WebinarLandingCopy = {
  hero: {
    quotaFootnote: Localized<string>;
    whatsappInquiry: Localized<string>;
  };
  problems: {
    title: Localized<string>;
    subtitle: Localized<string>;
    doubtLabel: Localized<string>;
  };
  whoIsThisFor: {
    title: Localized<string>;
    personaLabel: Localized<string>;
  };
  benefits: {
    title: Localized<string>;
    subtitle: Localized<string>;
    benefitLabel: Localized<string>;
    bringHomeLabel: Localized<string>;
  };
  testimonials: {
    title: Localized<string>;
    disclaimerBold: Localized<string>;
    disclaimerBody: Localized<string>;
    outcomeLabel: Localized<string>;
  };
  speakers: {
    title: Localized<string>;
    subtitle: Localized<string>;
  };
  bonuses: {
    title: Localized<string>;
    subtitle: Localized<string>;
    bonusLabel: Localized<string>;
  };
  agenda: {
    title: Localized<string>;
    subtitle: Localized<string>;
  };
  registration: {
    title: Localized<string>;
    subtitle: Localized<string>;
    bulletFreeTitle: Localized<string>;
    bulletFreeBody: Localized<string>;
    bulletDataTitle: Localized<string>;
    bulletDataBody: Localized<string>;
    bulletRecordingTitle: Localized<string>;
    bulletRecordingBody: Localized<string>;
    privacyNote: Localized<string>;
    submitCta: Localized<string>;
    successTitle: Localized<string>;
    successBody: Localized<string>;
    summaryEyebrow: Localized<string>;
    confirmWhatsapp: Localized<string>;
    registerAnother: Localized<string>;
    requiredSuffix: Localized<string>;
    errors: {
      required: Localized<string>;
      phoneInvalid: Localized<string>;
      emailInvalid: Localized<string>;
    };
    whatsappPlaceholders: {
      name: Localized<string>;
      phone: Localized<string>;
      domicile: Localized<string>;
      status: Localized<string>;
      childOptional: Localized<string>;
    };
  };
  followUp: {
    title: Localized<string>;
    subtitle: Localized<string>;
  };
  faq: {
    title: Localized<string>;
    subtitle: Localized<string>;
  };
  countdown: {
    label: Localized<string>;
    pastMessage: Localized<string>;
    units: {
      days: Localized<string>;
      hours: Localized<string>;
      minutes: Localized<string>;
      seconds: Localized<string>;
    };
  };
};

export const webinarLandingCopy: WebinarLandingCopy = {
  hero: {
    quotaFootnote: {
      id: "{remaining} dari 150 kursi tersisa · Pendaftaran ditutup otomatis saat kuota penuh",
      en: "{remaining} of 150 seats left · Registration closes automatically when full",
    },
    whatsappInquiry: {
      id: "Halo SkillPath Studio, saya ingin bertanya tentang Masterclass AI & Otomasi Bisnis.",
      en: "Hello SkillPath Studio, I would like to ask about the Business AI & Automation Masterclass.",
    },
  },
  problems: {
    title: {
      id: "Lima hambatan klasik saat tim mulai memakai AI",
      en: "Five operational bottlenecks when teams adopt AI",
    },
    subtitle: {
      id: "Sebagian besar bisnis gagal bukan karena kurang tools, melainkan karena tidak punya struktur konteks, SOP, dan pipeline eksekusi yang jelas.",
      en: "Most businesses stall not from a lack of tools, but from missing context structures, SOP standards, and execution pipelines.",
    },
    doubtLabel: { id: "Hambatan", en: "Bottleneck" },
  },
  whoIsThisFor: {
    title: {
      id: "Dirancang untuk tim bisnis yang mengejar output Senin pagi",
      en: "Built for operators shipping real outputs on Monday morning",
    },
    personaLabel: { id: "Profil", en: "Profile" },
  },
  benefits: {
    title: {
      id: "Enam aset kerja yang langsung Anda bawa pulang",
      en: "Six operational assets you take home from 1 night",
    },
    subtitle: {
      id: "Tanpa teori abstrak—setiap sesi menghasilkan dokumen, prompt, atau sheet kerja yang langsung siap diuji ke tim Anda.",
      en: "Zero abstract theory—every block delivers a working document, prompt system, or tracker ready for your team.",
    },
    benefitLabel: { id: "Aset", en: "Asset" },
    bringHomeLabel: { id: "Hasil langsung", en: "Direct output" },
  },
  testimonials: {
    title: {
      id: "Dampak nyata setelah menerapkan kerangka SkillPath",
      en: "Operational outcomes after deploying the SkillPath playbook",
    },
    disclaimerBold: { id: "Ilustrasi skenario industri", en: "Illustrative industry scenario" },
    disclaimerBody: {
      id: "— contoh metrik berdasarkan alur kerja peserta UMKM dan tim jasa Indonesia.",
      en: "— representative workflow benchmarks from Indonesian SME and service-team cohorts.",
    },
    outcomeLabel: { id: "Dampak terukur", en: "Measured impact" },
  },
  speakers: {
    title: {
      id: "Dua praktisi di satu panggung",
      en: "Two practitioners on one live stage",
    },
    subtitle: {
      id: "Kombinasi arsitek alur kerja AI dan pelatih adopsi operasional tim—memastikan sistem yang dibangun benar-benar dijalankan staf Anda.",
      en: "An AI workflow architect paired with an operations adoption lead—ensuring every system you build actually sticks with your team.",
    },
  },
  bonuses: {
    title: {
      id: "Paket sumber daya & template pendukung sesi",
      en: "Included templates, prompt kits & operational resources",
    },
    subtitle: {
      id: "Seluruh aset disusun dalam format Notion, Google Docs, dan Google Sheets agar langsung siap diduplikasi.",
      en: "Every resource ships in Notion, Google Docs, and Google Sheets for immediate duplication.",
    },
    bonusLabel: { id: "Bonus", en: "Bonus" },
  },
  agenda: {
    title: {
      id: "Rundown 150 menit tanpa basa-basi",
      en: "A tight 150-minute live rundown",
    },
    subtitle: {
      id: "Lima sesi praktik terstruktur ditambah klinik bedah kasus langsung dan tanya jawab terbuka.",
      en: "Five focused build blocks followed by a live case clinic and open Q&A.",
    },
  },
  registration: {
    title: { id: "Amankan kursi & terbitkan E-Ticket instan", en: "Reserve your seat & issue instant E-Ticket" },
    subtitle: {
      id: "Lengkapi data singkat untuk menerbitkan kode E-Ticket Anda, lalu konfirmasi akses Zoom via WhatsApp.",
      en: "Complete the short registration to generate your E-Ticket code and confirm Zoom access via WhatsApp.",
    },
    bulletFreeTitle: {
      id: "Tiket Gratis Live tanpa syarat tersembunyi",
      en: "Free Live pass with zero hidden fees",
    },
    bulletFreeBody: {
      id: "Ikuti siaran langsung Zoom 2,5 jam penuh dan sesi Q&A terbuka.",
      en: "Join the full 2.5-hour live Zoom broadcast and open Q&A.",
    },
    bulletDataTitle: { id: "Data khusus pengiriman akses kelas", en: "Used strictly for class access" },
    bulletDataBody: {
      id: "WhatsApp dan email hanya dipakai untuk E-Ticket, link Zoom, dan pengiriman rekaman.",
      en: "WhatsApp and email are used solely for your E-Ticket, Zoom link, and replay delivery.",
    },
    bulletRecordingTitle: {
      id: "Akses rekaman HD & 25 Prompt (VIP / Corporate)",
      en: "Lifetime HD replay & 25 Prompts (VIP / Corporate)",
    },
    bulletRecordingBody: {
      id: "Pelajari ulang kapan saja bersama tim Anda tanpa takut tertinggal.",
      en: "Rewatch anytime with your team without missing a single step.",
    },
    privacyNote: {
      id: "Data hanya untuk konfirmasi E-Ticket & akses Zoom.",
      en: "Used strictly for E-Ticket confirmation & Zoom access.",
    },
    submitCta: { id: "Terbitkan E-Ticket", en: "Issue E-Ticket" },
    successTitle: {
      id: "E-Ticket Anda berhasil diterbitkan",
      en: "Your E-Ticket has been issued",
    },
    successBody: {
      id: "Lanjutkan konfirmasi via WhatsApp agar panitia segera mengunci kursi dan mengirimkan link Zoom.",
      en: "Continue on WhatsApp so our team locks your seat and sends your Zoom room access.",
    },
    summaryEyebrow: { id: "Ringkasan peserta", en: "Attendee summary" },
    confirmWhatsapp: { id: "Konfirmasi via WhatsApp", en: "Confirm on WhatsApp" },
    registerAnother: { id: "Daftarkan peserta lain", en: "Register another attendee" },
    requiredSuffix: { id: "wajib diisi", en: "is required" },
    errors: {
      required: { id: "wajib diisi", en: "is required" },
      phoneInvalid: {
        id: "Format nomor WhatsApp minimal 8 digit",
        en: "WhatsApp number must be at least 8 digits",
      },
      emailInvalid: { id: "Format email tidak valid", en: "Email format is invalid" },
    },
    whatsappPlaceholders: {
      name: { id: "(nama)", en: "(name)" },
      phone: { id: "(nomor)", en: "(number)" },
      domicile: { id: "-", en: "-" },
      status: { id: "-", en: "-" },
      childOptional: { id: "-", en: "-" },
    },
  },
  followUp: {
    title: {
      id: "Alur lengkap dari registrasi hingga hari H",
      en: "Exact timeline from registration to live stage",
    },
    subtitle: {
      id: "Setiap tahap terkoordinasi otomatis agar Anda dan tim tidak melewatkan materi maupun pengingat jadwal.",
      en: "Every milestone is mapped clearly so your team never misses a link, prompt kit, or reminder.",
    },
  },
  faq: {
    title: {
      id: "Pertanyaan yang paling sering ditanyakan",
      en: "Frequently asked questions",
    },
    subtitle: {
      id: "Masih ada detail khusus untuk tim perusahaan? Hubungi panitia SkillPath Studio langsung via WhatsApp.",
      en: "Need custom arrangements for your company team? Message SkillPath Studio directly on WhatsApp.",
    },
  },
  countdown: {
    label: { id: "Mulai siaran langsung dalam", en: "Live stage begins in" },
    pastMessage: {
      id: "Sesi sedang berlangsung — rekaman HD dikirim ke peserta terdaftar.",
      en: "Session in progress — HD replay is queued for registered attendees.",
    },
    units: {
      days: { id: "HARI", en: "DAYS" },
      hours: { id: "JAM", en: "HRS" },
      minutes: { id: "MENIT", en: "MIN" },
      seconds: { id: "DETIK", en: "SEC" },
    },
  },
};

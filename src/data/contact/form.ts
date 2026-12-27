import type { Localized } from "@/i18n/localized";

export type FormField = {
  name: string;
  label: Localized<string>;
  placeholder: Localized<string>;
  required: boolean;
  type: "text" | "tel" | "email" | "select" | "textarea";
  options?: { value: string; label: Localized<string> }[];
  helper?: Localized<string>;
};

export const formFields: FormField[] = [
  {
    name: "name",
    label: { id: "Nama lengkap", en: "Full name" },
    placeholder: { id: "Contoh: Budi Santoso", en: "e.g. Budi Santoso" },
    required: true,
    type: "text",
  },
  {
    name: "business",
    label: { id: "Nama bisnis / brand", en: "Business / brand name" },
    placeholder: {
      id: "Contoh: PT Maju Bersama",
      en: "e.g. Acme Studio",
    },
    required: true,
    type: "text",
  },
  {
    name: "contact",
    label: { id: "Email atau WhatsApp", en: "Email or WhatsApp" },
    placeholder: {
      id: "08xx xxxx xxxx atau email@anda.com",
      en: "+62 8xx xxxx xxxx or you@company.com",
    },
    required: true,
    type: "text",
    helper: {
      id: "Kami akan menghubungi Anda via kontak ini",
      en: "We will reach out to you via this contact",
    },
  },
  {
    name: "need",
    label: { id: "Yang Anda butuhkan", en: "What you need" },
    placeholder: { id: "Pilih kebutuhan utama", en: "Select primary need" },
    required: true,
    type: "select",
    options: [
      {
        value: "company-profile",
        label: { id: "Website company profile", en: "Company profile website" },
      },
      {
        value: "landing-page",
        label: { id: "Landing page / campaign", en: "Landing page / campaign" },
      },
      {
        value: "dashboard",
        label: {
          id: "Dashboard / web app ringan",
          en: "Dashboard / lightweight web app",
        },
      },
      {
        value: "automation",
        label: {
          id: "Automation & integrasi",
          en: "Automation & integrations",
        },
      },
      {
        value: "multiple",
        label: {
          id: "Lebih dari satu (kombinasi)",
          en: "More than one (combination)",
        },
      },
      {
        value: "belum-pasti",
        label: {
          id: "Belum yakin — perlu diskusi dulu",
          en: "Not sure yet — let's discuss first",
        },
      },
    ],
  },
  {
    name: "budget",
    label: { id: "Estimasi budget", en: "Estimated budget" },
    placeholder: { id: "Pilih kisaran budget", en: "Select budget range" },
    required: true,
    type: "select",
    options: [
      { value: "<10jt", label: { id: "< 10 juta", en: "< IDR 10m" } },
      { value: "10-25jt", label: { id: "10–25 juta", en: "IDR 10–25m" } },
      { value: "25-50jt", label: { id: "25–50 juta", en: "IDR 25–50m" } },
      { value: ">50jt", label: { id: "> 50 juta", en: "> IDR 50m" } },
      {
        value: "belum-tahu",
        label: {
          id: "Belum tahu — tergantung scope",
          en: "Not sure yet — depends on scope",
        },
      },
    ],
  },
  {
    name: "message",
    label: {
      id: "Pesan tambahan (opsional)",
      en: "Additional notes (optional)",
    },
    placeholder: {
      id: "Ceritakan singkat bisnis, target customer, atau referensi website yang Anda suka",
      en: "Briefly describe your business, target customers, or reference websites you like",
    },
    required: false,
    type: "textarea",
    helper: {
      id: "Akan membantu kami memahami kebutuhan lebih cepat",
      en: "Helps us understand your needs faster",
    },
  },
];

export const whatsappPrefill: Localized<string> = {
  id: `Halo AppVibe, saya tertarik untuk diskusi kebutuhan website/app untuk bisnis saya.

Nama: [nama]
Bisnis: [nama bisnis]
Kontak: [WhatsApp/email]
Kebutuhan: [pilih: Company profile / Landing page / Dashboard / Automation / Kombinasi / Belum yakin]
Estimasi budget: [pilih: <10jt / 10-25jt / 25-50jt / >50jt / Belum tahu]
Pesan tambahan: [opsional]

Bisa dijadwalkan untuk diskusi awal?`,
  en: `Hello AppVibe, I'd like to discuss a website/app for my business.

Name: [name]
Business: [business]
Contact: [contact]
Need: [need]
Estimated budget: [budget]
Additional notes: [notes]

Could we schedule an initial discussion?`,
};

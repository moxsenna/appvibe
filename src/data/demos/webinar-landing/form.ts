import type { Localized } from "@/i18n/localized";

export type FormFieldOption = {
  value: string;
  label: Localized<string>;
};

export type FormField = {
  name: string;
  label: Localized<string>;
  placeholder: Localized<string>;
  required: boolean;
  type: "text" | "tel" | "email" | "select" | "textarea";
  options?: FormFieldOption[];
  helper?: Localized<string>;
};

export const formFields: FormField[] = [
  {
    name: "name",
    label: { id: "Nama Lengkap", en: "Full Name" },
    placeholder: { id: "Contoh: Dimas Prakoso", en: "e.g. Dimas Prakoso" },
    required: true,
    type: "text",
  },
  {
    name: "phone",
    label: { id: "Nomor WhatsApp", en: "WhatsApp Number" },
    placeholder: { id: "0812 xxxx xxxx", en: "0812 xxxx xxxx" },
    required: true,
    type: "tel",
    helper: {
      id: "Link Zoom dan E-Ticket dikirim ke nomor ini",
      en: "Zoom link and E-Ticket confirmation are sent here",
    },
  },
  {
    name: "email",
    label: { id: "Email Kerja / Pribadi", en: "Work or Personal Email" },
    placeholder: {
      id: "dimas@perusahaan.id",
      en: "dimas@company.com",
    },
    required: true,
    type: "email",
    helper: {
      id: "Untuk pengiriman link rekaman HD & pustaka prompt",
      en: "Used for HD replay and prompt library delivery",
    },
  },
  {
    name: "domicile",
    label: { id: "Domisili Kota", en: "City / Domicile" },
    placeholder: { id: "Contoh: Jakarta Selatan", en: "e.g. South Jakarta" },
    required: true,
    type: "text",
  },
  {
    name: "status",
    label: { id: "Peran / Divisi", en: "Role / Department" },
    placeholder: { id: "Pilih peran Anda", en: "Select your role" },
    required: true,
    type: "select",
    options: [
      { value: "founder", label: { id: "Pemilik Bisnis / Founder", en: "Business Owner / Founder" } },
      { value: "ops", label: { id: "Manajer Operasional / HR", en: "Operations / HR Manager" } },
      { value: "marketing", label: { id: "Marketing / Sales Lead", en: "Marketing / Sales Lead" } },
      { value: "consultant", label: { id: "Konsultan / Agensi", en: "Consultant / Agency" } },
      { value: "pro", label: { id: "Profesional / Freelancer", en: "Professional / Freelancer" } },
    ],
  },
  {
    name: "childOptional",
    label: {
      id: "Bisnis & Fokus Otomasi (opsional)",
      en: "Business & Automation Focus (optional)",
    },
    placeholder: {
      id: "Contoh: PT Nusantara Digital — SOP & CS WhatsApp",
      en: "e.g. Nusantara Digital — SOPs & WhatsApp CS",
    },
    required: false,
    type: "text",
  },
];

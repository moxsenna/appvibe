import type { Localized } from "@/i18n/localized";

export type Testimonial = {
  name: Localized<string>;
  role: Localized<string>;
  quote: Localized<string>;
  outcome: Localized<string>;
};

export const testimonials: Testimonial[] = [
  {
    name: { id: "Hendra Wijaya", en: "Hendra Wijaya" },
    role: { id: "Pemilik Agensi Properti · Jakarta", en: "Property Agency Owner · Jakarta" },
    quote: {
      id: "Sebelumnya setiap agen baru butuh dua minggu hanya untuk memahami SOP follow-up. Dengan template Claude Projects dari sesi ini, dokumen SOP kami selesai dalam satu sore.",
      en: "New agents used to spend two weeks just learning follow-up rules. Using the Claude Projects SOP flow from this session, our playbook was ready in one afternoon.",
    },
    outcome: {
      id: "Hemat 6 jam/minggu penyusunan SOP & briefing",
      en: "Saved 6 hrs/week on SOPs & onboarding",
    },
  },
  {
    name: { id: "Nadia Kusuma", en: "Nadia Kusuma" },
    role: { id: "Marketing Lead · Klinik Kecantikan", en: "Marketing Lead · Aesthetic Clinic" },
    quote: {
      id: "Yang paling berguna adalah cara mengunci brand voice agar caption dan skrip balasan WhatsApp CS tidak terdengar seperti template AI pasaran.",
      en: "The brand voice guardrails changed everything—our captions and WhatsApp customer replies stopped sounding like generic AI copy.",
    },
    outcome: {
      id: "Produksi konten 2 minggu selesai dalam 90 menit",
      en: "2 weeks of content drafted in 90 minutes",
    },
  },
  {
    name: { id: "Bima Pratama", en: "Bima Pratama" },
    role: { id: "Operations Manager · Logistik B2B", en: "Operations Manager · B2B Logistics" },
    quote: {
      id: "Kami tidak jadi membeli 3 software CRM mahal karena pipeline pelacak lead di Google Sheets + skrip H+1/H+3 ternyata jauh lebih cepat dipakai tim admin.",
      en: "We skipped buying three pricey CRM subscriptions because the Google Sheets lead tracker and H+1/H+3 scripts worked immediately for our admin team.",
    },
    outcome: {
      id: "Zero biaya CRM tambahan, respons lead < 15 menit",
      en: "Zero extra SaaS cost, < 15 min lead response",
    },
  },
  {
    name: { id: "Sari Rahmawati", en: "Sari Rahmawati" },
    role: { id: "Konsultan Pajak & Keuangan · Surabaya", en: "Tax & Finance Consultant · Surabaya" },
    quote: {
      id: "Alur riset calon klien sebelum meeting dan rangkuman notulen otomatis membuat saya bisa menangani lebih banyak klien korporat tanpa lembur.",
      en: "The pre-call prospect research flow and automated meeting summaries let me handle more corporate retainers without working past midnight.",
    },
    outcome: {
      id: "Persiapan proposal B2B turun dari 3 jam ke 20 menit",
      en: "Proposal prep cut from 3 hrs to 20 minutes",
    },
  },
];

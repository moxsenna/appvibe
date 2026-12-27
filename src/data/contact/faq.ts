import type { Localized } from "@/i18n/localized";

export type FAQ = {
  question: Localized<string>;
  answer: Localized<string>;
};

export const faqs: FAQ[] = [
  {
    question: {
      id: "Apakah konsultasi awal via WhatsApp berbayar?",
      en: "Is the initial WhatsApp consultation paid?",
    },
    answer: {
      id: "100% gratis tanpa komitmen. Anda bisa berdiskusi langsung dengan Bima mengenai kebutuhan bisnis, estimasi biaya, dan rekomendasi solusi sebelum memutuskan mulai.",
      en: "100% free with no commitment. You can discuss your business needs, cost estimates, and recommended solutions directly with Bima before deciding to start.",
    },
  },
  {
    question: {
      id: "Berapa biaya mulai untuk membuat website?",
      en: "What is the starting cost to build a website?",
    },
    answer: {
      id: "Landing page mulai dari Rp499.000, Company Profile mulai dari Rp2.500.000, dan Web App/Sistem Custom disesuaikan dengan tingkat kerumitan alur. Pembayaran menggunakan termin 50% DP dan 50% pelunasan.",
      en: "Landing pages start from IDR 499k, Company Profile sites start from IDR 2.5m, and Custom Web Apps/Systems are scoped by workflow complexity. Payment is split 50% deposit and 50% on delivery.",
    },
  },
  {
    question: {
      id: "Bagaimana jika saya belum punya materi tulisan dan gambar?",
      en: "What if I don't have copywriting or images ready yet?",
    },
    answer: {
      id: "Kami melayani pembuatan copywriting bisnis yang terstruktur serta desain visualnya. Anda cukup menceritakan poin produk/layanan Anda.",
      en: "We handle structured business copywriting as well as visual design. You simply share the key points of your products or services.",
    },
  },
  {
    question: {
      id: "Berapa lama waktu pengerjaannya?",
      en: "How long does a project take?",
    },
    answer: {
      id: "Landing page di bawah 7 hari, Company profile 7–30 hari, dan sistem custom sekitar 30–90 hari tergantung kompleksitas.",
      en: "Landing pages take under 7 days, Company Profile sites 7–30 days, and custom systems around 30–90 days depending on complexity.",
    },
  },
  {
    question: {
      id: "Apakah ada garansi setelah website selesai?",
      en: "Is there a warranty after the website launches?",
    },
    answer: {
      id: "Ada garansi perbaikan bug gratis selama 30 hari pertama pasca go-live, serta opsi paket maintenance bulanan bila membutuhkan pendampingan teknis jangka panjang.",
      en: "Yes, there is a free 30-day bug-fix warranty after go-live, plus optional monthly maintenance plans if you need ongoing technical support.",
    },
  },
];

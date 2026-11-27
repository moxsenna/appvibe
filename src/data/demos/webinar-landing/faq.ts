import type { Localized } from "@/i18n/localized";

export type FAQ = {
  question: Localized<string>;
  answer: Localized<string>;
};

export const faqs: FAQ[] = [
  {
    question: {
      id: "Apa perbedaan tiket Gratis Live, VIP, dan Corporate Team?",
      en: "What is the difference between Free Live, VIP, and Corporate Team passes?",
    },
    answer: {
      id: "Tiket Gratis Live memberi akses penuh ke siaran langsung Zoom 2,5 jam + Q&A + ringkasan slide PDF. Tiket VIP (Rp 149.000) menambahkan rekaman HD seumur hidup, transkrip, 25 Prompt & SOP siap salin, serta E-Sertifikat. Paket Corporate Team (Rp 590.000) mencakup 5 kursi VIP sekaligus plus 1 sesi klinik implementasi privat 30 menit.",
      en: "Free Live includes full access to the 2.5-hour live Zoom session, Q&A, and PDF summary slides. VIP (IDR 149,000) adds lifetime HD replay, full transcript, 25 copy-ready Business Prompts & SOPs, and an E-Certificate. Corporate Team (IDR 590,000) covers 5 VIP seats plus a private 30-minute implementation clinic.",
    },
  },
  {
    question: {
      id: "Apakah peserta harus punya latar belakang coding atau IT?",
      en: "Do attendees need a coding or technical background?",
    },
    answer: {
      id: "Tidak sama sekali. Seluruh studi kasus dan alur kerja menggunakan tools yang sudah akrab seperti ChatGPT, Claude, Perplexity, Notion, Google Sheets, dan WhatsApp.",
      en: "Not at all. Every workflow uses accessible business tools like ChatGPT, Claude, Perplexity, Notion, Google Sheets, and WhatsApp.",
    },
  },
  {
    question: {
      id: "Bagaimana cara menerima E-Ticket dan link Zoom setelah mendaftar?",
      en: "How do I receive my E-Ticket and Zoom link after registering?",
    },
    answer: {
      id: "Begitu Anda mengisi form registrasi, kode E-Ticket (format SKP-AI-XXXX) langsung diterbitkan di layar. Anda cukup klik tombol konfirmasi WhatsApp, dan tim SkillPath Studio mengirimkan link Zoom pada H-1 serta pengingat 1 jam sebelum acara dimulai.",
      en: "Right after submitting the registration form, your E-Ticket code (SKP-AI-XXXX) appears instantly. Click the WhatsApp confirmation button and SkillPath Studio sends your Zoom room link on D-1 plus a 1-hour reminder.",
    },
  },
  {
    question: {
      id: "Apakah ada rekaman jika berhalangan hadir tepat pukul 19.00 WIB?",
      en: "Is there a replay if I cannot join live at 7:00 PM WIB?",
    },
    answer: {
      id: "Rekaman video HD seumur hidup, transkrip lengkap, dan paket 25 Prompt & SOP tersedia untuk pemegang tiket VIP dan Corporate Team, dikirim paling lambat H+1 setelah sesi berakhir.",
      en: "Lifetime HD replay, full transcripts, and the 25 Prompt & SOP library are included for VIP and Corporate Team pass holders, delivered within 24 hours after the live session.",
    },
  },
  {
    question: {
      id: "Apakah paket Corporate Team mendapat invoice resmi untuk reimburse kantor?",
      en: "Does the Corporate Team bundle include an official invoice for reimbursement?",
    },
    answer: {
      id: "Ya. Untuk paket Corporate Team (5 kursi), tim kami menerbitkan invoice dan kwitansi resmi atas nama perusahaan Anda sebelum atau sesudah konfirmasi WhatsApp.",
      en: "Yes. Corporate Team (5 seats) registrations receive an official company invoice and receipt upon WhatsApp confirmation.",
    },
  },
  {
    question: {
      id: "Apakah data perusahaan saya aman jika ikut sesi Live Bedah Kasus?",
      en: "Is my company data safe during the Live Case Clinic?",
    },
    answer: {
      id: "Kami memandu cara melakukan anonimisasi angka sensitif atau data pelanggan sebelum dimasukkan ke model AI. Data pendaftaran Anda juga hanya dipakai untuk pengiriman tiket, link Zoom, dan materi kelas.",
      en: "We demonstrate how to anonymize sensitive numbers and client records before prompting AI. Your registration details are strictly used for ticket delivery, Zoom access, and class materials.",
    },
  },
];

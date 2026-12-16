export interface UmkmPackage {
  id: "google-ads" | "website" | "bundle";
  name: string;
  tagline: string;
  price: string;
  pricePeriod: string;
  originalPrice?: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
  note: string;
}

export interface DeliverableGroup {
  id: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface UmkmCategory {
  title: string;
  examples: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
}

export interface UmkmFaq {
  question: string;
  answer: string;
}

export const PROGRAM_UMKM_QUOTA = {
  bannerText: "Program Bantu UMKM — Kuota Terbatas Bulan Ini (Tersisa 4 Slot Pendampingan)",
  anchorSaving: "Hemat Rp 2.000.000",
};

export const UMKM_CATEGORIES: UmkmCategory[] = [
  {
    title: "Kuliner, Katering & Hampers",
    examples: "Katering harian/acara, bakery, frozen food, snack box, warung makan.",
  },
  {
    title: "Jasa & Layanan Rumah",
    examples: "Servis AC, bengkel, laundry, sedot WC, renovasi rumah, pindahan.",
  },
  {
    title: "Klinik, Kecantikan & Kesehatan",
    examples: "Klinik gigi, perawatan kulit, fisioterapi, apotek, pijat keluarga.",
  },
  {
    title: "Konveksi, Sablon & Percetakan",
    examples: "Seragam kantor, kaos custom, kemasan UMKM, cetak brosur & banner.",
  },
  {
    title: "Supplier, Grosir & B2B Lokal",
    examples: "Distributor bahan baku, alat tulis kantor, sewa alat proyek, packaging.",
  },
  {
    title: "Kursus, Travel & Jasa Profesional",
    examples: "Bimbel, kursus setir, travel umrah/wisata, notaris, konsultan lokal.",
  },
];

export const DELIVERABLE_GROUPS: DeliverableGroup[] = [
  {
    id: "strategi",
    stepLabel: "01 — Strategi & Bedah Bisnis",
    title: "Sesi Google Meet 1-on-1 & Riset Pembeli",
    subtitle:
      "Kami tidak asal pasang iklan atau bikin web template. Semua dimulai dari memahami cara bisnis Anda menghasilkan uang.",
    items: [
      {
        title: "Google Meet 1-on-1 Bedah Kebutuhan Bisnis (30–45 Menit)",
        description:
          "Diskusi langsung memetakan produk/jasa paling menguntungkan, margin, area jangkauan, dan kendala jualan yang sedang dihadapi.",
      },
      {
        title: "Riset Kata Kunci Pembeli (High-Intent Keywords)",
        description:
          "Menemukan kata kunci yang benar-benar diketik orang saat siap beli (mis. 'jasa katering nasi box terdekat', bukan sekadar cari resep).",
      },
      {
        title: "Audit Alur Chat WhatsApp",
        description:
          "Membantu merapikan template pesan pembuka WhatsApp agar calon pembeli langsung menyebutkan kebutuhan dan mudah di-follow up.",
      },
    ],
  },
  {
    id: "website",
    stepLabel: "02 — Website Siap Jualan",
    title: "Landing Page Mobile-First & Konversi WA",
    subtitle:
      "Dibuat khusus agar pengunjung dari HP nyaman membaca, langsung percaya, dan segera klik tombol WhatsApp.",
    items: [
      {
        title: "Desain Mobile-First & Cepat Dibuka",
        description:
          "Lebih dari 80% pencari di Google membuka lewat HP. Tampilan dibuat ringan, rapi, dan tidak membuat calon pembeli menunggu lama.",
      },
      {
        title: "Copywriting Penjualan Sesuai Profil Usaha",
        description:
          "Anda tidak perlu pusing menulis kata-kata sendiri. Kami susun headline, keunggulan, daftar layanan, hingga FAQ berdasarkan hasil Google Meet.",
      },
      {
        title: "Integrasi Tombol WhatsApp & Tracking Klik",
        description:
          "Setiap tombol WA dipasangi pelacakan agar Anda tahu persis berapa banyak calon pembeli yang datang dari Google Ads.",
      },
      {
        title: "Setup Domain, Hosting & Keamanan SSL",
        description:
          "Dibantu sampai website resmi online dengan alamat profesional dan gembok keamanan HTTPS.",
      },
    ],
  },
  {
    id: "ads",
    stepLabel: "03 — Google Ads & Creative",
    title: "Pembuatan Ads Creative & Setup Kampanye Tertarget",
    subtitle:
      "Iklan disiapkan agar budget Anda hanya keluar untuk calon pembeli di area dan kata kunci yang tepat.",
    items: [
      {
        title: "Pembuatan Ads Creative & Ad Copy",
        description:
          "Penulisan variasi headline, deskripsi iklan yang memancing klik, ekstensi callout/sitelink, serta aset visual iklan jika dibutuhkan.",
      },
      {
        title: "Filter Negative Keywords (Anti-Boncos)",
        description:
          "Memblokir pencarian yang tidak relevan (seperti kata 'gratis', 'lowongan', atau 'cara membuat sendiri') agar saldo iklan tidak terbuang.",
      },
      {
        title: "Geo-Targeting Lokasi Usaha",
        description:
          "Iklan bisa diatur khusus di kota, kecamatan, atau radius tertentu di sekitar toko/kantor Anda.",
      },
      {
        title: "Monitoring Awal & Laporan Sederhana",
        description:
          "Pemantauan performa minggu awal dan laporan ringkas yang mudah dipahami tanpa istilah marketing yang memusingkan.",
      },
    ],
  },
];

export const UMKM_PACKAGES: UmkmPackage[] = [
  {
    id: "google-ads",
    name: "Paket Google Ads",
    tagline: "Untuk UMKM yang sudah punya website siap jualan dan ingin langsung mendatangkan trafik dari Google.",
    price: "Rp 2,5jt",
    pricePeriod: "/ bulan",
    ctaLabel: "Pilih Google Ads",
    features: [
      "Google Meet 1-on-1 bedah target pasar & kata kunci",
      "Riset High-Intent Keywords & Negative Keywords",
      "Pembuatan Ads Creative & Ad Copy siap tayang",
      "Setup akun, struktur kampanye & geo-targeting",
      "Pasang tracking konversi klik WhatsApp",
      "Monitoring, optimasi rutin & laporan performa bulanan",
    ],
    note: "Biaya jasa Rp 2,5jt/bulan — belum termasuk saldo iklan Google Ads & pembuatan website.",
  },
  {
    id: "bundle",
    name: "Paket Hemat: Google Ads + Website UMKM",
    tagline:
      "Gabungan lengkap Paket Google Ads + Paket Website UMKM dalam satu paket terima beres — lebih hemat dan langsung terhubung.",
    price: "Rp 3jt",
    pricePeriod: "/ bulan pertama",
    originalPrice: "Rp 5jt",
    badge: "PALING HEMAT • PAKET GOOGLE ADS + PAKET WEBSITE UMKM",
    highlighted: true,
    ctaLabel: "Ambil Paket Hemat 3jt",
    features: [
      "Seluruh isi Paket Google Ads (senilai Rp 2,5jt/bln) — riset keyword, ads creative & setup kampanye",
      "Seluruh isi Paket Website UMKM (senilai Rp 2,5jt) — landing page mobile-first, copywriting & domain/SSL",
      "Google Meet 1-on-1 bedah kebutuhan bisnis & sinkronisasi pesan iklan + website",
      "Setup tracking penuh dari klik iklan Google sampai chat WhatsApp",
      "Bonus: Sesi evaluasi performa via Google Meet setelah iklan tayang",
    ],
    note: "Sudah termasuk Paket Website UMKM + Paket Google Ads bulan pertama (hemat Rp 2jt). Belum termasuk saldo iklan Google Ads.",
  },
  {
    id: "website",
    name: "Paket Website UMKM",
    tagline: "Untuk UMKM yang baru ingin merapikan profil usaha online sebelum mulai beriklan nanti.",
    price: "Rp 2,5jt",
    pricePeriod: "/ sekali bayar",
    ctaLabel: "Pilih Website",
    features: [
      "Google Meet 1-on-1 bedah kebutuhan & struktur halaman",
      "Desain Landing Page mobile-first siap jualan",
      "Copywriting produk/jasa yang jelas & meyakinkan",
      "Integrasi tombol WhatsApp langsung & form singkat",
      "Bantuan setup domain, hosting cepat & SSL (HTTPS)",
      "1x sesi revisi sebelum website resmi dipublikasikan",
    ],
    note: "Sekali bayar untuk pembuatan website. Belum termasuk setup kampanye & ads creative Google Ads.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Daftar & Jadwalkan Google Meet",
    duration: "Hari 1",
    description:
      "Isi form singkat atau chat WhatsApp, lalu kita tentukan jadwal Google Meet 1-on-1 sesuai waktu luang Anda.",
  },
  {
    step: "02",
    title: "Bedah Bisnis & Riset Kata Kunci",
    duration: "Hari 1–2",
    description:
      "Di sesi 1-on-1, kami gali keunggulan usaha Anda, target area, dan menyusun daftar kata kunci pembeli potensial.",
  },
  {
    step: "03",
    title: "Produksi Website & Ads Creative",
    duration: "Hari 3–6",
    description:
      "Tim kami membangun landing page, menulis copywriting, serta menyiapkan Ads Creative & struktur kampanye Google Ads.",
  },
  {
    step: "04",
    title: "Review Bareng, Tayang & Evaluasi",
    duration: "Hari 7+",
    description:
      "Setelah Anda setuju dengan hasilnya, website & iklan resmi ditayangkan, lalu dipantau performanya bersama.",
  },
];

export const UMKM_FAQS: UmkmFaq[] = [
  {
    question: "Apakah biaya Rp 3 juta sudah termasuk saldo iklan Google Ads?",
    answer:
      "Biaya Rp 3 juta adalah biaya jasa pembuatan website, riset kata kunci, pembuatan ads creative, dan setup kampanye sampai siap jalan. Saldo iklan (budget harian Google Ads) dibayarkan langsung oleh Anda ke akun Google Ads milik Anda sendiri—sehingga 100% transparan tanpa mark-up.",
  },
  {
    question: "Berapa modal saldo iklan harian yang disarankan untuk UMKM?",
    answer:
      "Tergantung bidang usaha dan kota target, tapi umumnya UMKM bisa mulai dengan budget Rp 50.000 – Rp 100.000 per hari. Saat sesi Google Meet 1-on-1, kami bantu hitungkan estimasi yang paling masuk akal untuk margin usaha Anda.",
  },
  {
    question: "Saya gaptek dan belum pernah pakai Google Ads, apakah dibimbing?",
    answer:
      "Justru program ini dirancang untuk pemilik usaha yang tidak mau pusing urusan teknis. Anda cukup fokus melayani pembeli di WhatsApp; hal teknis seperti domain, desain web, riset keyword, dan setup iklan kami yang kerjakan.",
  },
  {
    question: "Apakah akun Google Ads dan website menjadi milik saya sepenuhnya?",
    answer:
      "Ya, 100% milik Anda. Akun Google Ads dibuat atas nama/email bisnis Anda, dan Anda bisa memantau pengeluaran serta performa iklannya kapan saja.",
  },
  {
    question: "Berapa lama proses pengerjaannya sampai iklan mulai tayang?",
    answer:
      "Rata-rata 5–7 hari kerja sejak sesi Google Meet 1-on-1 dilakukan dan materi dasar (seperti foto produk/info harga) kami terima.",
  },
];

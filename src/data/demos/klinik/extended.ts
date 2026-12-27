import type { Localized } from "@/i18n/localized";

export type ClinicCategoryKey = "skin" | "dental" | "maternal" | "wellness";

export const clinicCategoryLabels: Record<
  ClinicCategoryKey,
  Localized<string>
> = {
  skin: { id: "Kulit & Estetika", en: "Skin & Aesthetics" },
  dental: { id: "Dental & Scaling", en: "Dental & Scaling" },
  maternal: { id: "Ibu & Keluarga", en: "Maternal & Family" },
  wellness: { id: "Psikologi & Wellness", en: "Psychology & Wellness" },
};

export const clinicServicePricing: Record<
  string,
  {
    category: ClinicCategoryKey;
    priceIdr: number;
    priceLabel: Localized<string>;
    recommendedDoctorId: string;
    image: string;
  }
> = {
  "konsultasi-kulit": {
    category: "skin",
    priceIdr: 150_000,
    priceLabel: { id: "Mulai Rp 150.000", en: "From IDR 150,000" },
    recommendedDoctorId: "anindita",
    image: "/images/demo/klinik-service-facial.webp",
  },
  facial: {
    category: "skin",
    priceIdr: 380_000,
    priceLabel: { id: "Mulai Rp 380.000", en: "From IDR 380,000" },
    recommendedDoctorId: "anindita",
    image: "/images/demo/natura-skin-clinic-product.webp",
  },
  "dental-checkup": {
    category: "dental",
    priceIdr: 200_000,
    priceLabel: { id: "Mulai Rp 200.000", en: "From IDR 200,000" },
    recommendedDoctorId: "raka",
    image: "/images/demo/klinik-service-dental.webp",
  },
  scaling: {
    category: "dental",
    priceIdr: 350_000,
    priceLabel: { id: "Mulai Rp 350.000", en: "From IDR 350,000" },
    recommendedDoctorId: "raka",
    image: "/images/demo/klinik-service-dental.webp",
  },
  bidan: {
    category: "maternal",
    priceIdr: 180_000,
    priceLabel: { id: "Rp 180.000", en: "IDR 180,000" },
    recommendedDoctorId: "meisya",
    image: "/images/demo/natura-skin-clinic-reception.webp",
  },
  konseling: {
    category: "wellness",
    priceIdr: 420_000,
    priceLabel: { id: "Rp 420.000 / sesi", en: "IDR 420,000 / session" },
    recommendedDoctorId: "nadia",
    image: "/images/demo/klinik-service-wellness.webp",
  },
  fisioterapi: {
    category: "wellness",
    priceIdr: 320_000,
    priceLabel: { id: "Rp 320.000", en: "IDR 320,000" },
    recommendedDoctorId: "anindita",
    image: "/images/demo/natura-skin-clinic-treatment-room.webp",
  },
  wellness: {
    category: "wellness",
    priceIdr: 250_000,
    priceLabel: { id: "Rp 250.000", en: "IDR 250,000" },
    recommendedDoctorId: "nadia",
    image: "/images/demo/klinik-service-wellness.webp",
  },
};

export type ClinicBranch = {
  id: string;
  city: string;
  name: Localized<string>;
  address: string;
  phone: string;
  hours: Localized<string>;
  parking: Localized<string>;
  transit: Localized<string>;
  facilities: Localized<string[]>;
};

export const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: "bandung",
    city: "Bandung",
    name: {
      id: "NaturaCare Clinic — Cabang Bandung (Cihapit)",
      en: "NaturaCare Clinic — Bandung Branch (Cihapit)",
    },
    address: "Jl. Anggrek Sehat No. 18, Cihapit, Bandung 40114",
    phone: "(022) 420-1828",
    hours: {
      id: "Senin–Sabtu 08.30–18.00 · Minggu 10.00–14.00",
      en: "Mon–Sat 08:30–18:00 · Sunday 10:00–14:00",
    },
    parking: {
      id: "Parkir pasien 8 mobil & area ramah kursi roda di lantai dasar.",
      en: "Patient parking for 8 cars and wheelchair-accessible ground entry.",
    },
    transit: {
      id: "10 menit dari exit Tol Pasteur via Jl. Riau.",
      en: "10 minutes from Pasteur toll exit via Jl. Riau.",
    },
    facilities: {
      id: ["4 Ruang Treatment Privat", "Klinik Dental Modern", "Ruang Laktasi", "Apotek Resmi"],
      en: ["4 Private Treatment Rooms", "Modern Dental Suite", "Nursing Room", "Licensed Dispensary"],
    },
  },
  {
    id: "jakarta",
    city: "Jakarta Selatan",
    name: {
      id: "NaturaCare Clinic — Cabang Dharmawangsa",
      en: "NaturaCare Clinic — Dharmawangsa Branch",
    },
    address: "Jl. Dharmawangsa Raya No. 42, Kebayoran Baru, Jakarta Selatan",
    phone: "(021) 7279-3310",
    hours: {
      id: "Senin–Sabtu 09.00–19.00 · Minggu by appointment",
      en: "Mon–Sat 09:00–19:00 · Sunday by appointment",
    },
    parking: {
      id: "Parkir valet gratis untuk pasien & ruang tunggu tenang.",
      en: "Complimentary patient valet parking & quiet waiting lounge.",
    },
    transit: {
      id: "6 menit dari Stasiun MRT Blok A / Kemang.",
      en: "6 minutes from Blok A MRT Station / Kemang.",
    },
    facilities: {
      id: ["Ruang Konseling Kedap Suara", "Facial & Laser Suite", "Studio Fisioterapi", "Dental Care"],
      en: ["Soundproof Counseling Suites", "Facial & Laser Suite", "Physio Studio", "Dental Care"],
    },
  },
];

export type ClinicArticle = {
  id: string;
  category: Localized<string>;
  readTime: Localized<string>;
  author: string;
  date: string;
  title: Localized<string>;
  excerpt: Localized<string>;
  paragraphs: Localized<string[]>;
};

export const CLINIC_ARTICLES: ClinicArticle[] = [
  {
    id: "skin-barrier-dasar",
    category: { id: "Kulit & Skincare", en: "Skin & Skincare" },
    readTime: { id: "4 menit baca", en: "4 min read" },
    author: "dr. Anindita Prameswari",
    date: "18 Okt 2026",
    title: {
      id: "Tanda Skin Barrier Sedang Lelah — dan Kenapa Menambah Produk Justru Memperburuknya",
      en: "Signs Your Skin Barrier Is Compromised — and Why Layering More Actives Backfires",
    },
    excerpt: {
      id: "Kulit terasa perih saat memakai pelembap atau mendadak kusam? Sebelum mengganti seluruh rangkaian skincare, kenali langkah pemulihan dasar.",
      en: "Stinging when applying moisturizer or sudden dullness? Learn the basic recovery reset before overhauling your entire routine.",
    },
    paragraphs: {
      id: [
        "Banyak pasien datang membawa lima hingga tujuh produk aktif sekaligus—mulai dari eksfoliasi asam harian hingga retinol berkadar tinggi—dengan harapan kulit cepat cerah. Padahal gejala perih, kemerahan di area hidung, atau kulit terasa tertarik setelah mencuci muka adalah sinyal awal skin barrier kelelahan.",
        "Langkah pertama yang kami sarankan saat konsultasi adalah menyederhanakan rutinitas selama 14 hari ke tiga elemen inti: pembersih lembut tanpa sulfat keras, pelembap berfokus ceramide, dan tabir surya spektrum luas.",
        "Setelah kondisi kulit kembali tenang, dokter akan mengevaluasi apakah bahan aktif perlu diperkenalkan kembali satu per satu dengan frekuensi terukur.",
      ],
      en: [
        "Many clients arrive using five to seven active products simultaneously—daily acids alongside high-strength retinoids—hoping for fast radiance. Stinging, redness around the nose, or tightness after cleansing are classic signs of an overworked skin barrier.",
        "Our first clinical recommendation is a 14-day simplification reset: a gentle non-stripping cleanser, a ceramide-rich moisturizer, and broad-spectrum sunscreen.",
        "Once calm returns, your physician evaluates whether specific actives should be reintroduced gradually one by one.",
      ],
    },
  },
  {
    id: "scaling-gigi-berkala",
    category: { id: "Kesehatan Gigi", en: "Dental Health" },
    readTime: { id: "3 menit baca", en: "3 min read" },
    author: "drg. Raka Mahendra",
    date: "09 Okt 2026",
    title: {
      id: "Mengapa Karang Gigi Tetap Terbentuk Meski Rajin Menyikat Gigi Dua Kali Sehari",
      en: "Why Tartar Still Builds Up Even When You Brush Twice a Day",
    },
    excerpt: {
      id: "Plak lunak yang tidak terjangkau sikat di sela geraham belakang mengeras menjadi karang dalam hitungan minggu. Ini panduan interval kontrol yang realistis.",
      en: "Soft plaque missed behind lower incisors and molars mineralizes within weeks. Here is a realistic check-up cadence.",
    },
    paragraphs: {
      id: [
        "Menyikat gigi membersihkan sekitar 60–70% permukaan gigi, namun area di balik gigi seri bawah dan celah gusi tetap mudah menimbun plak bercampur mineral air liur.",
        "Saat plak mengeras menjadi kalkulus (karang gigi), sikat gigi biasa tidak lagi mampu mengangkatnya. Scaling profesional setiap 6 bulan membantu menjaga gusi tetap sehat sekaligus mendeteksi lubang kecil sebelum menimbulkan nyeri.",
      ],
      en: [
        "Brushing covers roughly 60–70% of tooth surfaces, while areas behind lower front teeth and along the gumline still trap plaque mixed with salivary minerals.",
        "Once mineralized into tartar, brushing alone cannot remove it. Routine scaling every six months protects gum health and catches early cavities before discomfort begins.",
      ],
    },
  },
  {
    id: "persiapan-kelahiran-tenang",
    category: { id: "Ibu & Kehamilan", en: "Maternal Care" },
    readTime: { id: "5 menit baca", en: "5 min read" },
    author: "Bidan Meisya Rahmani",
    date: "27 Sep 2026",
    title: {
      id: "Checklist Trimester Ketiga: Menyiapkan Rencana Persalinan yang Tenang untuk Ibu & Pasangan",
      en: "Third-Trimester Checklist: Preparing a Calm Birth Plan for Parents",
    },
    excerpt: {
      id: "Persiapan persalinan bukan hanya tas rumah sakit—tetapi juga kesepakatan peran pendamping, teknik napas dasar, dan pengenalan tanda awal.",
      en: "Birth readiness goes beyond packing a hospital bag—it aligns partner support roles, breathing cues, and early labor signs.",
    },
    paragraphs: {
      id: [
        "Memasuki minggu ke-32 kehamilan, banyak calon orang tua merasa cemas karena terlalu banyak informasi berbeda di media sosial. Sesi konsultasi bidan membantu menyaring prioritas yang relevan dengan kondisi ibu.",
        "Kami mendampingi pasangan menyusun daftar kontak fasilitas rujukan, latihan pernapasan relaksasi sederhana, serta rencana dukungan pasca-melahirkan di minggu pertama di rumah.",
      ],
      en: [
        "Entering week 32, expectant parents often feel overwhelmed by conflicting advice online. Midwife consultations help filter what truly matters for your pregnancy.",
        "We guide couples through referral hospital checklists, practical relaxation breathing techniques, and a calm first-week postpartum support plan.",
      ],
    },
  },
  {
    id: "kelola-stres-kerja",
    category: { id: "Kesehatan Mental", en: "Mental Wellbeing" },
    readTime: { id: "4 menit baca", en: "4 min read" },
    author: "Nadia Putri, M.Psi., Psikolog",
    date: "12 Sep 2026",
    title: {
      id: "Kapan Rasa Lelah Kerja Berubah Menjadi Burnout — dan Apa yang Dibahas di Sesi Konseling Pertama",
      en: "When Work Fatigue Crosses Into Burnout — and What Happens in Your First Counseling Session",
    },
    excerpt: {
      id: "Banyak klien menunda konseling karena bingung harus mulai bercerita dari mana. Sesi awal dirancang terstruktur, aman, dan tanpa penghakiman.",
      en: "Many clients delay booking because they aren't sure what to say first. Initial sessions are structured, calm, and confidential.",
    },
    paragraphs: {
      id: [
        "Tidur cukup di akhir pekan tetapi tetap merasa kehabisan energi di Senin pagi adalah ciri khas kelelahan emosional yang menumpuk. Di sesi konseling pertama, Anda tidak dituntut langsung menceritakan seluruh riwayat hidup.",
        "Psikolog membantu memetakan pemicu stres utama saat ini, pola istirahat, dan menetapkan satu hingga dua penyesuaian batas kerja yang realistis untuk dicoba selama dua minggu ke depan.",
      ],
      en: [
        "Sleeping through the weekend yet waking up drained on Monday morning signals accumulated emotional fatigue. In a first session, you are never expected to unpack your entire life story at once.",
        "Your psychologist helps map current stressors, recovery habits, and one or two realistic boundary adjustments to test over the next two weeks.",
      ],
    },
  },
];

export const CLINIC_TIME_SLOTS = [
  "09:00 WIB",
  "10:30 WIB",
  "13:00 WIB",
  "15:00 WIB",
  "16:30 WIB",
] as const;

export const CLINIC_BANK_NOTES = {
  id: "QRIS · Debit/Kredit · Transfer Bank",
  en: "QRIS · Debit/Credit · Bank Transfer",
};

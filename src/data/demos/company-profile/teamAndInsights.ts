import { same, type Localized } from "@/i18n/localized";

export type PartnerProfile = {
  id: string;
  initials: string;
  name: string;
  role: Localized<string>;
  experience: Localized<string>;
  credentials: Localized<string>;
  specialty: Localized<string[]>;
  bio: Localized<string>;
  color: string;
};

export const partnerProfiles: PartnerProfile[] = [
  {
    id: "hendra-pratama",
    initials: "HP",
    name: "Hendra Pratama, MBA",
    role: {
      id: "Managing Partner · Operations & Strategy",
      en: "Managing Partner · Operations & Strategy",
    },
    experience: {
      id: "14 tahun pengalaman operasional & restrukturisasi",
      en: "14 years in operations & business restructuring",
    },
    credentials: same("Ex-Operations Lead FMCG · Certified Lean Six Sigma Black Belt"),
    specialty: {
      id: ["Audit Operasional", "Restrukturisasi Tim", "Supply & Fulfillment"],
      en: ["Operations Audit", "Team Restructuring", "Supply & Fulfillment"],
    },
    bio: {
      id: "Memimpin lebih dari 45 proyek pemetaan proses bisnis untuk perusahaan distribusi, klinik multi-cabang, dan kontraktor menengah di Jabodetabek serta Bandung.",
      en: "Led over 45 business process mapping engagements for distributors, multi-branch clinics, and mid-size contractors across Greater Jakarta and Bandung.",
    },
    color: "#111315",
  },
  {
    id: "larasati-wibowo",
    initials: "LW",
    name: "Larasati Wibowo, M.Psi.",
    role: {
      id: "Principal Partner · SOP & People Systems",
      en: "Principal Partner · SOP & People Systems",
    },
    experience: {
      id: "11 tahun di pengembangan SDM & standar layanan",
      en: "11 years in people systems & service standards",
    },
    credentials: same("Certified HRBP · Service Excellence Facilitator"),
    specialty: {
      id: ["Penyusunan SOP", "Onboarding Tim", "KPI Frontliner"],
      en: ["SOP Design", "Staff Onboarding", "Frontline KPIs"],
    },
    bio: {
      id: "Merancang dokumentasi SOP praktis yang mudah dipahami staf lapangan dan program onboarding 5 hari agar standar layanan tetap seragam saat perusahaan membuka cabang baru.",
      en: "Designs practical frontline SOP playbooks and 5-day onboarding systems so service standards remain consistent as companies open new branches.",
    },
    color: "#065F46",
  },
  {
    id: "bagus-santoso",
    initials: "BS",
    name: "Bagus Santoso",
    role: {
      id: "Director · Commercial & Sales Workflow",
      en: "Director · Commercial & Sales Workflow",
    },
    experience: {
      id: "10 tahun di B2B sales & CRM architecture",
      en: "10 years in B2B sales & CRM architecture",
    },
    credentials: same("B2B Revenue Playbook Architect"),
    specialty: {
      id: ["Pipeline B2B", "Follow-up WhatsApp", "Conversion Audit"],
      en: ["B2B Pipeline", "WhatsApp Follow-up", "Conversion Audit"],
    },
    bio: {
      id: "Membantu agensi, vendor manufaktur, dan perusahaan jasa menyusun pipeline penjualan yang terukur sehingga setiap inquiry tercatat rapi dari kontak pertama hingga closing.",
      en: "Helps agencies, manufacturers, and service firms build measurable sales pipelines where every inquiry is tracked cleanly from first contact to close.",
    },
    color: "#0F172A",
  },
  {
    id: "nadia-kusuma",
    initials: "NK",
    name: "Nadia Kusuma, Ak.",
    role: {
      id: "Lead Consultant · KPI & BI Reporting",
      en: "Lead Consultant · KPI & BI Reporting",
    },
    experience: {
      id: "9 tahun di manajemen kontrol & business intelligence",
      en: "9 years in management control & business intelligence",
    },
    credentials: same("Chartered Accountant · Looker & Spreadsheet Systems"),
    specialty: {
      id: ["Dashboard KPI", "Unit Economics", "Weekly Owner Recap"],
      en: ["KPI Dashboards", "Unit Economics", "Weekly Owner Recaps"],
    },
    bio: {
      id: "Mengubah rekap penjualan dan biaya operasional yang tersebar di chat menjadi dashboard mingguan satu halaman yang bisa dibaca pemilik bisnis dalam 5 menit.",
      en: "Transforms scattered sales and cost logs into clean one-page weekly owner dashboards readable in five minutes.",
    },
    color: "#1B4332",
  },
];

export type ExecutiveInsight = {
  id: string;
  category: Localized<string>;
  readTime: Localized<string>;
  date: string;
  title: Localized<string>;
  excerpt: Localized<string>;
  takeaways: Localized<string[]>;
  body: Localized<string[]>;
};

export const executiveInsights: ExecutiveInsight[] = [
  {
    id: "sop-yang-dipakai-tim",
    category: { id: "Sistem & SOP", en: "Systems & SOP" },
    readTime: { id: "5 menit baca", en: "5 min read" },
    date: "14 Okt 2026",
    title: {
      id: "Kenapa 80% Dokumen SOP Tidak Pernah Dibuka Lagi oleh Staf — dan Cara Memperbaikinya",
      en: "Why 80% of SOP Binders Gather Dust — and How to Write Standards Teams Actually Use",
    },
    excerpt: {
      id: "SOP setebal 60 halaman selalu kalah oleh kebiasaan bertanya di grup WhatsApp. Pelajari format 1 halaman per skenario yang langsung dipakai di hari pertama.",
      en: "A 60-page binder always loses to asking questions in a WhatsApp group. Here is the one-page-per-scenario format teams adopt on day one.",
    },
    takeaways: {
      id: [
        "Pisahkan SOP menjadi checklist eksekusi harian dan panduan eskalasi khusus.",
        "Gunakan tangkapan layar asli alat kerja tim (POS, WhatsApp, form order).",
        "Uji SOP baru ke staf paling junior sebelum disahkan manajemen.",
      ],
      en: [
        "Split SOPs into daily execution checklists and exception escalation rules.",
        "Include real screenshots of the exact tools your staff use daily.",
        "Pilot every new SOP with your newest hire before final sign-off.",
      ],
    },
    body: {
      id: [
        "Banyak pemilik bisnis merasa masalah inkonsistensi layanan akan selesai begitu perusahaan memiliki dokumen SOP resmi. Namun tiga bulan setelah disusun, staf baru tetap bertanya hal yang sama ke senior atau langsung ke owner.",
        "Akar masalahnya bukan kurangnya disiplin tim, melainkan format SOP yang ditulis seperti makalah akademik—penuh definisi umum tanpa langkah nyata saat pelanggan komplain atau sistem bermasalah.",
        "Di Pratama Karya Konsultan, kami menyusun setiap SOP dalam tiga bagian maksimal satu halaman: Pemicu (kapan proses dimulai), Urutan Aksi (maksimal 7 langkah konkret), dan Batas Eskalasi (kapan wajib lapor ke atasan). Hasilnya, waktu onboarding staf baru di klien multi-cabang kami rata-rata turun dari dua minggu menjadi lima hari kerja.",
      ],
      en: [
        "Many founders expect service inconsistency to disappear once a formal SOP manual is written. Three months later, new hires are still messaging seniors or the owner for basic daily decisions.",
        "The issue is rarely team discipline—it is format. Traditional SOPs read like policy essays rather than step-by-step guides for rush-hour moments or customer exceptions.",
        "At Pratama Karya Konsultan, every core SOP fits on one page with three blocks: Trigger (when the flow begins), Action Sequence (up to 7 concrete steps), and Escalation Rule (when a supervisor steps in). Across our multi-branch clients, new hire ramp-up typically drops from two weeks to five business days.",
      ],
    },
  },
  {
    id: "audit-bottleneck-order",
    category: { id: "Operasional", en: "Operations" },
    readTime: { id: "6 menit baca", en: "6 min read" },
    date: "02 Okt 2026",
    title: {
      id: "Menemukan 3 Titik Bocor Terbesar di Alur Order-to-Cash Bisnis Jasa & Distribusi",
      en: "Finding the 3 Biggest Leaks in Service & Distribution Order-to-Cash Flows",
    },
    excerpt: {
      id: "Omzet naik tapi kas terasa ketat dan komplain pengiriman meningkat? Biasanya bottleneck tersembunyi di serah terima antara sales, admin invoice, dan gudang.",
      en: "Revenue rising while cash feels tight and fulfillment complaints mount? Bottlenecks almost always hide in handoffs between sales, invoicing, and ops.",
    },
    takeaways: {
      id: [
        "Lacak waktu tunggu antar-divisi, bukan hanya kecepatan kerja masing-masing orang.",
        "Tetapkan satu sumber kebenaran status order yang tidak bergantung pada chat pribadi.",
        "Standarkan syarat DP dan konfirmasi jadwal sebelum pekerjaan dimulai.",
      ],
      en: [
        "Measure wait time between handoffs, not just individual task speed.",
        "Establish one shared order-status tracker outside private chat threads.",
        "Standardize deposit confirmation and schedule sign-off before execution starts.",
      ],
    },
    body: {
      id: [
        "Saat melakukan audit operasional, keluhan yang paling sering kami dengar dari direksi adalah tim sudah bekerja lembur tetapi proyek tetap terlambat atau invoice telat ditagih.",
        "Ketika kami petakan alur kerja dari inquiry masuk hingga pelunasan, lebih dari 60% waktu yang hilang bukan terjadi saat pengerjaan teknis, melainkan di celah serah terima antar-divisi—misalnya sales sudah menjanjikan jadwal di chat, tetapi tim lapangan baru tahu H-1.",
        "Dengan merapikan titik serah terima menggunakan form singkat dan status order terpusat, satu klien kontraktor renovasi kami berhasil menaikkan konversi survei dari 35% ke 62% tanpa menambah kepala tim sales.",
      ],
      en: [
        "During operations audits, executives frequently tell us their teams are working overtime yet projects still slip and invoices go out late.",
        "When we map the journey from initial inquiry to final payment, over 60% of lost time happens in handoff gaps—for instance, sales promising a site visit in chat while field teams only hear about it the night before.",
        "By tightening handoff triggers with a structured intake form and shared status tracker, one renovation contractor client lifted survey conversion from 35% to 62% without adding headcount.",
      ],
    },
  },
  {
    id: "pipeline-b2b-tanpa-crm-mahal",
    category: { id: "Sales Process", en: "Sales Process" },
    readTime: { id: "4 menit baca", en: "4 min read" },
    date: "19 Sep 2026",
    title: {
      id: "Menata Pipeline Penjualan B2B: Dari Chat WhatsApp Berantakan Menjadi Follow-Up Disiplin",
      en: "Structuring a B2B Sales Pipeline: Moving from Scattered WhatsApp Chats to Reliable Follow-Up",
    },
    excerpt: {
      id: "Tidak perlu langsung membeli software enterprise. Yang paling krusial adalah definisi stage yang jelas dan ritme follow-up H+1, H+3, dan H+7.",
      en: "You do not need expensive enterprise software on day one. Clear stage definitions and disciplined Day-1, Day-3, and Day-7 follow-ups drive the real lift.",
    },
    takeaways: {
      id: [
        "Batasi stage pipeline maksimal 5–6 tahap agar tim sales patuh mengisi.",
        "Siapkan 5 template balasan awal untuk menyaring budget dan kebutuhan sejak menit pertama.",
        "Review mingguan 30 menit khusus untuk deal yang macet lebih dari 7 hari.",
      ],
      en: [
        "Keep pipeline stages to 5–6 clear steps so reps actually update them.",
        "Use 5 intake reply templates to qualify budget and timeline early.",
        "Run a focused 30-minute weekly review on deals stalled over 7 days.",
      ],
    },
    body: {
      id: [
        "Sebagian besar bisnis B2B kehilangan 25–40% prospek potensial bukan karena kalah harga, tetapi karena follow-up berhenti setelah penawaran PDF dikirim.",
        "Dengan membagi prospek ke dalam kategori prioritas dan memberi jadwal sentuhan ulang H+1, H+3, H+7, serta H+14 dengan konteks yang relevan, tim sales tidak perlu menebak siapa yang harus dihubungi pagi ini.",
      ],
      en: [
        "Most B2B service firms lose 25–40% of viable prospects not because of pricing, but because follow-up stops right after a PDF proposal is sent.",
        "Grouping prospects into clear priority tiers with structured Day-1, Day-3, Day-7, and Day-14 follow-up scripts ensures reps always know who to call each morning.",
      ],
    },
  },
  {
    id: "dashboard-mingguan-6-kpi",
    category: { id: "KPI & Reporting", en: "KPI & Reporting" },
    readTime: { id: "5 menit baca", en: "5 min read" },
    date: "05 Sep 2026",
    title: {
      id: "6 Metrik Mingguan yang Wajib Ada di Meja Owner Setiap Senin Pagi",
      en: "The 6 Weekly Metrics Every Business Owner Should Review on Monday Morning",
    },
    excerpt: {
      id: "Terlalu banyak angka membuat laporan mingguan tidak pernah dibaca. Pilih 6 indikator awal (leading & lagging) untuk menjaga margin dan kecepatan tim.",
      en: "Too many metrics kill weekly reviews. Track six leading and lagging indicators to protect margin and delivery speed.",
    },
    takeaways: {
      id: [
        "Gabungkan metrik hasil (omzet, margin) dengan metrik penggerak (lead baru, waktu respons).",
        "Tetapkan jam kunci pengisian data setiap Jumat pukul 15.00 WIB.",
        "Gunakan indikator hijau/kuning/merah agar deviasi langsung terlihat.",
      ],
      en: [
        "Pair lagging outputs (revenue, margin) with leading drivers (new leads, response time).",
        "Lock a weekly data cutoff every Friday at 15:00 WIB.",
        "Use simple green/amber/red thresholds so bottlenecks jump out immediately.",
      ],
    },
    body: {
      id: [
        "Laporan bulanan dari akuntan baru selesai tanggal 15 bulan berikutnya—terlalu lambat untuk mengoreksi penurunan konversi atau pembengkakan jam lembur.",
        "Dashboard mingguan ringkas dengan 6 KPI utama memberi pemilik bisnis sinyal dini setiap Senin pagi dalam waktu kurang dari lima menit, tanpa harus menunggu tutup buku akhir bulan.",
      ],
      en: [
        "Monthly accounting closes often arrive on the 15th of the following month—far too late to fix a drop in conversion or rising overtime.",
        "A concise six-KPI weekly scorecard gives owners early warning signals every Monday morning in under five minutes.",
      ],
    },
  },
];

export type CompanyScaleId = "smb" | "growth" | "enterprise";

export const companyScales: {
  id: CompanyScaleId;
  label: Localized<string>;
  staffNote: Localized<string>;
  multiplier: number;
  baseWeeks: number;
}[] = [
  {
    id: "smb",
    label: { id: "UMKM Berkembang", en: "Growing SMB" },
    staffNote: { id: "5–15 staf", en: "5–15 staff" },
    multiplier: 1,
    baseWeeks: 2,
  },
  {
    id: "growth",
    label: { id: "Menengah / Multi-Tim", en: "Mid-Size / Multi-Team" },
    staffNote: { id: "16–50 staf", en: "16–50 staff" },
    multiplier: 1.45,
    baseWeeks: 3,
  },
  {
    id: "enterprise",
    label: { id: "Korporat / Multi-Cabang", en: "Corporate / Multi-Branch" },
    staffNote: { id: "50+ staf", en: "50+ staff" },
    multiplier: 1.9,
    baseWeeks: 4,
  },
];

export const modulePricingMap: Record<
  string,
  { weeks: number; baseMinJuta: number; baseMaxJuta: number; workshops: number }
> = {
  "audit-operasional": { weeks: 2, baseMinJuta: 12, baseMaxJuta: 16, workshops: 2 },
  "penyusunan-sop": { weeks: 2, baseMinJuta: 14, baseMaxJuta: 19, workshops: 3 },
  "optimasi-sales": { weeks: 2, baseMinJuta: 11, baseMaxJuta: 15, workshops: 2 },
  "digitalisasi-workflow": { weeks: 2, baseMinJuta: 15, baseMaxJuta: 22, workshops: 3 },
  "pendampingan-manajemen": { weeks: 3, baseMinJuta: 12, baseMaxJuta: 18, workshops: 4 },
  "dashboard-reporting": { weeks: 2, baseMinJuta: 10, baseMaxJuta: 14, workshops: 2 },
};

import { same, type Localized } from "@/i18n/localized";

export const brand = {
  name: same("GrahaNusa Properti & Karya"),
  wordmark: same("GRAHANUSA"),
  tagline: {
    id: "Temukan properti dan proyek hunian dengan informasi yang lebih jelas.",
    en: "Discover property and residential projects with clearer, comparable information.",
  } satisfies Localized<string>,
  oneLiner: {
    id: "GrahaNusa Properti & Karya membantu keluarga dan investor menemukan hunian, ruko, dan proyek properti yang sesuai kebutuhan — dengan informasi yang lengkap, transparan, dan mudah dibandingkan.",
    en: "GrahaNusa Properti & Karya helps families and investors find homes, shophouses, and property projects that fit their goals — with complete, transparent information that is easy to compare.",
  } satisfies Localized<string>,
  address: same("Jl. Taman Sari Indah No. 12, Bandung, Jawa Barat"),
  phone: same("(022) 8734-9990"),
  email: same("hello@grahanusa.example"),
  primaryColor: "#1C1917",
  accentColor: "#7C2D12",
  disclaimer: {
    id: "Harga, ketersediaan, dan spesifikasi dapat berubah tanpa pemberitahuan. Konfirmasi final dilakukan saat survei lokasi atau pertemuan dengan tim GrahaNusa.",
    en: "Pricing, availability, and specifications may change without notice. Final terms are confirmed during a site visit or meeting with the GrahaNusa team.",
  } satisfies Localized<string>,
  demoDisclaimer: {
    id: "Harga, ketersediaan, dan spesifikasi dapat berubah tanpa pemberitahuan. Konfirmasi final dilakukan saat survei lokasi atau pertemuan dengan tim kami.",
    en: "Pricing, availability, and specifications may change without notice. Final terms are confirmed during a site visit or meeting with our team.",
  } satisfies Localized<string>,
  mainCta: {
    id: "Jadwal Survei",
    en: "Book Site Visit",
  } satisfies Localized<string>,
  secondaryCta: {
    id: "Lihat Semua Listing",
    en: "View All Listings",
  } satisfies Localized<string>,
};

export type Brand = typeof brand;

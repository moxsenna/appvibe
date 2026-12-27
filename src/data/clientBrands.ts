import type { Localized } from "@/i18n/localized";

export interface ClientBrand {
  id: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  sector: Localized<string>;
  alt: Localized<string>;
  /** True when the logo badge is relatively wide (horizontal lockup) */
  wide?: boolean;
}

export const clientBrandsCopy = {
  eyebrow: {
    id: "Klien & Kolaborasi",
    en: "Clients & Collaborations",
  },
  title: {
    id: "Brand yang pernah kami kerjakan.",
    en: "Brands we have worked with.",
  },
  subtitle: {
    id: "Mulai dari institusi pendidikan, platform belajar digital, aplikasi komunitas, hingga jaringan mitra produk nasional — dibangun langsung bersama tim inti di balik masing-masing brand.",
    en: "From educational institutions and digital learning platforms to community apps and national partner networks — built directly alongside the core teams behind each brand.",
  },
  footnote: {
    id: "Selain studi kasus interaktif di etalase studio, logo di atas merupakan brand dan organisasi yang pernah berkolaborasi dalam pengembangan website, platform digital, maupun dukungan teknologi.",
    en: "Alongside the interactive demos in our studio showcase, these logos represent brands and organizations we have collaborated with across websites, digital platforms, and engineering support.",
  },
  counterLabel: {
    id: "09 BRAND TERVERIFIKASI",
    en: "09 VERIFIED BRANDS",
  },
} as const;

export const clientBrands: ClientBrand[] = [
  {
    id: "digicubes-indonesia",
    name: "Digicubes Indonesia",
    logo: "/images/clients/digicubes-indonesia.webp",
    width: 228,
    height: 260,
    sector: { id: "Inkubator", en: "Incubator" },
    alt: {
      id: "Logo Digicubes Indonesia — klien yang pernah dikerjakan AppVibe Studio",
      en: "Digicubes Indonesia logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "sr12-khalifa",
    name: "SR12 KHALIFA",
    logo: "/images/clients/sr12-khalifa.webp",
    width: 260,
    height: 47,
    wide: true,
    sector: { id: "Kemitraan", en: "Partner" },
    alt: {
      id: "Logo SR12 KHALIFA — brand mitra yang pernah dikerjakan AppVibe Studio",
      en: "SR12 KHALIFA logo — partner brand worked with by AppVibe Studio",
    },
  },
  {
    id: "kampus-digital",
    name: "Kampus Digital",
    logo: "/images/clients/kampus-digital.webp",
    width: 216,
    height: 260,
    sector: { id: "EdTech & LMS", en: "EdTech & LMS" },
    alt: {
      id: "Logo Kampus Digital — klien yang pernah dikerjakan AppVibe Studio",
      en: "Kampus Digital logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "tekad-academy",
    name: "TEKAD · Talent Digital Academy",
    logo: "/images/clients/tekad-academy.webp",
    width: 260,
    height: 207,
    sector: { id: "Akademi", en: "Academy" },
    alt: {
      id: "Logo TEKAD Talent Digital Academy — brand yang pernah dikerjakan AppVibe Studio",
      en: "TEKAD Talent Digital Academy logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "kbm",
    name: "KBM",
    logo: "/images/clients/kbm.webp",
    width: 202,
    height: 260,
    sector: { id: "Literasi", en: "Publishing" },
    alt: {
      id: "Logo KBM — brand yang pernah dikerjakan AppVibe Studio",
      en: "KBM logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "bunayo",
    name: "Bunayo",
    logo: "/images/clients/bunayo.webp",
    width: 260,
    height: 88,
    wide: true,
    sector: { id: "Edukasi", en: "Education" },
    alt: {
      id: "Logo Bunayo — brand yang pernah dikerjakan AppVibe Studio",
      en: "Bunayo logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "siklusio",
    name: "Siklusio",
    logo: "/images/clients/siklusio.webp",
    width: 260,
    height: 166,
    sector: { id: "Digital App", en: "Digital App" },
    alt: {
      id: "Logo Siklusio — brand yang pernah dikerjakan AppVibe Studio",
      en: "Siklusio logo — brand worked with by AppVibe Studio",
    },
  },
  {
    id: "pondok-quran-abdurrahman",
    name: "Pondok Qur'an Digitalpreneur Abdurrahman Bin Auf",
    logo: "/images/clients/pondok-quran-abdurrahman.webp",
    width: 169,
    height: 169,
    sector: { id: "Pesantren", en: "Academy" },
    alt: {
      id: "Logo Pondok Qur'an Digitalpreneur Abdurrahman Bin Auf — institusi yang pernah dikerjakan AppVibe Studio",
      en: "Pondok Qur'an Digitalpreneur Abdurrahman Bin Auf logo — institution worked with by AppVibe Studio",
    },
  },
  {
    id: "lakoku",
    name: "Lakoku",
    logo: "/images/clients/lakoku.webp",
    width: 220,
    height: 220,
    sector: { id: "Story App", en: "Interactive App" },
    alt: {
      id: "Logo Lakoku — platform interactive fiction yang pernah dikerjakan AppVibe Studio",
      en: "Lakoku logo — interactive fiction platform worked with by AppVibe Studio",
    },
  },
];

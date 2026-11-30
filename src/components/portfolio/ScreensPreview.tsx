import type { ReactNode } from "react";
import type { PortfolioItem } from "@/types/portfolio";
import type { Lang } from "@/i18n/types";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import {
  CompanyProfilePreview,
  type CompanyProfilePreviewVariant,
} from "@/components/portfolio/visuals/CompanyProfilePreview";
import {
  PropertyPreview,
  type PropertyPreviewVariant,
} from "@/components/portfolio/visuals/PropertyPreview";
import {
  ClinicPreview,
  type ClinicPreviewVariant,
} from "@/components/portfolio/visuals/ClinicPreview";
import {
  WebinarLandingPreview,
  type WebinarLandingPreviewVariant,
} from "@/components/portfolio/visuals/WebinarLandingPreview";

type ScreensPreviewProps = {
  item: PortfolioItem;
};

const COMPANY_PROFILE_VARIANTS: CompanyProfilePreviewVariant[] = [
  "hero",
  "services",
  "portfolio",
  "inquiry",
  "testimonials",
];

const PROPERTY_VARIANTS: PropertyPreviewVariant[] = [
  "hero",
  "listing",
  "detail",
  "gallery",
  "inquiry",
];

const CLINIC_VARIANTS: ClinicPreviewVariant[] = [
  "hero",
  "services",
  "service-detail",
  "experts",
  "schedule",
  "faq",
  "contact",
];

const WEBINAR_LANDING_VARIANTS: WebinarLandingPreviewVariant[] = [
  "hero",
  "problem-benefit",
  "agenda",
  "speaker-bonus",
  "registration",
  "faq-sticky",
];

const DEMO_GALLERY_MAP: Record<string, string[]> = {
  "natura-skin-clinic": [
    "/images/demo/natura-skin-clinic-product.webp",
    "/images/demo/natura-skin-clinic-reception.webp",
    "/images/demo/natura-skin-clinic-treatment-room.webp",
  ],
  "nusa-grove-residences": [
    "/images/demo/nusa-grove-residences-exterior.webp",
    "/images/demo/nusa-grove-residences-interior.webp",
    "/images/demo/nusa-grove-residences-courtyard.webp",
  ],
  "kelaspintar-ai": [
    "/images/demo/kelaspintar-ai-hero.webp",
    "/images/demo/kelaspintar-ai-mentor-1.webp",
    "/images/demo/kelaspintar-ai-mentor-2.webp",
  ],
  "leadloop-crm": [
    "/images/demo/leadloop-crm-dashboard.webp",
    "/images/demo/leadloop-crm-d.webp",
    "/images/demo/leadloop-crm-S.webp",
  ],
  "banyu-villa": [
    "/images/demo/banyu-villa-pool.webp",
    "/images/demo/banyu-villa-bedroom.webp",
    "/images/demo/banyu-villa-bathroom.webp",
  ],
  "ruangtumbuh-interior": [
    "/images/demo/ruangtumbuh-interior-casa-aira.webp",
    "/images/demo/ruangtumbuh-interior-kosama-kitchen.webp",
    "/images/demo/ruangtumbuh-interior-ruma-rasa.webp",
    "/images/demo/ruangtumbuh-interior-sora-workspace.webp",
  ],
  "lunaria-wedding": [
    "/images/demo/lunaria-wedding-ceremony.webp",
    "/images/demo/lunaria-wedding-reception.webp",
    "/images/demo/lunaria-wedding-detail.webp",
  ],
  "satria-print": [
    "/images/demo/satria-print-factory.webp",
    "/images/demo/satria-print-apparel.webp",
    "/images/demo/satria-print-packing.webp",
  ],
  "kopi-pagi": [
    "/images/demo/kopi-pagi-es-kopi-pagi.webp",
    "/images/demo/kopi-pagi-interior.webp",
    "/images/demo/kopi-pagi-butter-bun.webp",
    "/images/demo/kopi-pagi-cloud-latte.webp",
  ],
  "mitra-legal": [
    "/images/demo/mitra-legal-office.webp",
    "/images/demo/mitra-legal-team.webp",
    "/images/demo/mitra-legal-hero.webp",
  ],
  littlestar: [
    "/images/demo/littlestar-1.webp",
    "/images/demo/littlestar-2.webp",
    "/images/demo/littlestar-3.webp",
  ],
  lakoku: [
    "/images/demo/lakoku-1.webp",
    "/images/demo/lakoku-2.webp",
    "/images/demo/lakoku-3.webp",
  ],
  "promotor-class": [
    "/images/demo/promotor-class-1.webp",
    "/images/demo/promotor-class-2.webp",
    "/images/demo/promotor-class-3.webp",
  ],
  "zorro-rental": [
    "/images/demo/zorro-rental-1.webp",
    "/images/demo/zorro-rental-2.webp",
    "/images/demo/zorro-rental-3.webp",
  ],
  "fwk-leather": [
    "/images/demo/fwk-leather-1.webp",
    "/images/demo/fwk-leather-2.webp",
    "/images/demo/fwk-leather-3.webp",
  ],
  "digicubes-sr12": [
    "/images/demo/digicubes-sr12-1.webp",
    "/images/demo/digicubes-sr12-2.webp",
    "/images/demo/digicubes-sr12-3.webp",
    "/images/demo/digicubes-sr12-4.webp",
  ],
};

function GenericScreenPlaceholder({
  item,
  index,
  total,
  lang,
}: {
  item: PortfolioItem;
  index: number;
  total: number;
  lang: Lang;
}) {
  const gallery = DEMO_GALLERY_MAP[item.slug];
  const screen = item.screens[index];
  const image =
    screen?.image ??
    (gallery ? gallery[index % gallery.length] : item.thumbnail);
  const titleText = pick(item.title, lang);
  const screenTitle = screen ? pick(screen.title, lang) : "";
  const altText = screenTitle ? `${titleText} — ${screenTitle}` : titleText;

  if (image) {
    return (
      <ParallaxFrame
        intensity={4}
        scale={1.06}
        className="aspect-[16/10] w-full bg-obsidian"
      >
        <img
          src={image}
          alt={altText}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent" />
      </ParallaxFrame>
    );
  }

  return (
    <div className="flex h-full min-h-[180px] flex-col justify-between p-5">
      <div>
        <div className="mb-3 h-4 w-2/3 rounded bg-av-signal opacity-80" />
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-av-border" />
          <div className="h-2 w-5/6 rounded bg-av-border" />
          <div className="h-2 w-4/6 rounded bg-av-border" />
        </div>
      </div>
      <p className="mt-4 text-xs text-av-muted">
        {lang === "id"
          ? `Layar ${index + 1} dari ${total}`
          : `Screen ${index + 1} of ${total}`}
      </p>
    </div>
  );
}

function renderScreenContent(
  item: PortfolioItem,
  index: number,
  lang: Lang,
): ReactNode {
  if (item.slug === "company-profile") {
    const variant = COMPANY_PROFILE_VARIANTS[index] ?? "hero";
    return <CompanyProfilePreview variant={variant} />;
  }

  if (item.slug === "klinik") {
    const variant = CLINIC_VARIANTS[index] ?? "hero";
    return <ClinicPreview variant={variant} />;
  }

  if (item.slug === "webinar-landing") {
    const variant = WEBINAR_LANDING_VARIANTS[index] ?? "hero";
    return <WebinarLandingPreview variant={variant} />;
  }

  if (item.slug === "properti") {
    const variant = PROPERTY_VARIANTS[index] ?? "hero";
    return <PropertyPreview variant={variant} />;
  }

  return (
    <GenericScreenPlaceholder
      item={item}
      index={index}
      total={item.screens.length}
      lang={lang}
    />
  );
}

const SECTION_COPY: Record<
  string,
  Record<Lang, { title: string; description: string }>
> = {
  "company-profile": {
    id: {
      title: "Cuplikan website company profile untuk jasa profesional",
      description:
        "Tampilan bagian utama Arunika Konsultan — hero, layanan, portfolio, form inquiry, dan testimoni skenario. Seluruh bagian dapat dicoba langsung pada demo interaktif.",
    },
    en: {
      title: "Company profile website preview for professional services",
      description:
        "Key sections of Arunika Konsultan — hero, services, portfolio, inquiry form, and scenario testimonials. Every section can be explored in the live interactive demo.",
    },
  },
  klinik: {
    id: {
      title: "Cuplikan website klinik, health, dan beauty",
      description:
        "7 layar utama NaturaCare Clinic — hero, layanan, detail layanan, tenaga ahli, jadwal & booking, FAQ skenario, serta lokasi & kontak dengan copy konsultatif yang aman.",
    },
    en: {
      title: "Clinic, health, and beauty website preview",
      description:
        "Seven core screens of NaturaCare Clinic — hero, services, service detail, practitioners, schedule & booking, scenario FAQ, and location & contact with safe consultative copy.",
    },
  },
  "webinar-landing": {
    id: {
      title: "Cuplikan landing page webinar dan campaign",
      description:
        "Bagian utama SkillPath Studio — hero dengan countdown, problem & benefit, agenda 5 sesi, pembicara & bonus, form pendaftaran, FAQ, dan CTA mobile.",
    },
    en: {
      title: "Webinar and campaign landing page preview",
      description:
        "Core sections of SkillPath Studio — hero with countdown, problem & benefits, five-session agenda, speakers & bonuses, registration form, FAQ, and mobile CTA.",
    },
  },
  properti: {
    id: {
      title: "Cuplikan website properti dan konstruksi",
      description:
        "Tampilan utama GrahaNusa Properti & Karya — hero dengan ringkasan unit unggulan, listing & filter, detail spesifikasi dengan simulasi KPR, galeri, dan form survei lokasi.",
    },
    en: {
      title: "Property and construction website preview",
      description:
        "Core sections of GrahaNusa Properti & Karya — hero with featured unit summary, listings & filters, specification detail with mortgage estimator, gallery, and site visit form.",
    },
  },
};

export function ScreensPreview({ item }: ScreensPreviewProps) {
  const { lang } = useLang();
  const sectionCopy = SECTION_COPY[item.slug]?.[lang];
  const isCaseStudyOnly = item.demoPath === item.caseStudyPath;
  const fallbackDescription = isCaseStudyOnly
    ? lang === "id"
      ? "Cuplikan layar dan alur fitur utama dari studi kasus proyek ini."
      : "Screen highlights and core feature flows from this project case study."
    : lang === "id"
      ? "Preview antarmuka per bagian. Setiap alur di bawah juga bisa dicoba langsung pada demo interaktif."
      : "Interface preview per section. Every flow below can also be explored in the live interactive demo.";

  return (
    <section className="border-t border-av-border bg-editorial-paper">
      <Container className="py-14 lg:py-20">
        <SectionHeader
          eyebrow={lang === "id" ? "Layar proyek" : "Project screens"}
          title={
            sectionCopy?.title ??
            (lang === "id"
              ? "Cuplikan struktur halaman dalam solusi ini"
              : "Screen structure inside this solution")
          }
          description={sectionCopy?.description ?? fallbackDescription}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {item.screens.map((screen, index) => (
            <Reveal
              key={screen.title[lang]}
              delay={Math.min(index % 2, 1) * 90}
              className={index === 0 ? "lg:col-span-2" : undefined}
            >
              <figure className="overflow-hidden rounded-xl border border-av-border bg-av-surface shadow-card transition-shadow duration-300 hover:shadow-card-hover">
                <div className="flex items-center justify-between border-b border-av-border-soft bg-obsidian px-4 py-2 text-[#A8C9C3]">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-mint-rim/70" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(item.screens.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="overflow-hidden border-b border-av-border-soft bg-av-canvas">
                  {renderScreenContent(item, index, lang)}
                </div>
                <figcaption className="grid gap-2 p-5 sm:grid-cols-[44px_1fr] sm:gap-4 sm:p-6">
                  <span className="font-mono text-xs font-semibold text-av-signal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-onest text-base font-bold text-av-ink">
                      {screen.title[lang]}
                    </h3>
                    <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-av-secondary">
                      {screen.description[lang]}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

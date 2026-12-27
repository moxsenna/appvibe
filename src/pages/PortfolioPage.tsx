import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import {
  AmbientHorizonLayer,
  ShaderSpotlightMedia,
} from "@/components/portfolio/ShaderSpotlightMedia";
import { portfolioItems } from "@/data/portfolio";
import type { PortfolioItem } from "@/types/portfolio";
import { routes } from "@/lib/routes";
import { usePageMeta } from "@/i18n/use-page-meta";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/cn";
import { gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";
import { trackEvent } from "@/lib/analytics";

type FilterGroupId =
  | "all"
  | "auto-hvac"
  | "us-redesign"
  | "health"
  | "property"
  | "saas"
  | "fnb"
  | "education"
  | "business";

const GROUP_SLUGS: Record<Exclude<FilterGroupId, "all">, string[]> = {
  "auto-hvac": [
    "motor-city-auto-repair",
    "als-auto-repair",
    "worth-automotive-exhaust",
    "teds-garage",
    "ecs-auto-repair",
    "jn-auto-service",
    "garage360-mechanics",
    "castanedas-auto-repair",
    "rs-automotive-works",
    "paradise-hvac",
    "olveras-auto-repair",
    "keith-hvac",
    "rockys-automotive",
    "ac-assistance",
    "keans-auto-repair",
  ],
  "us-redesign": [
    "electrician-on-call",
    "texas-mobile-mechanics",
    "auto-1-repair-center",
    "temp-pro-mechanical",
    "douglas-electrical-services",
    "beattie-automotive",
    "fort-worth-mechanical-group",
    "specialty-z",
    "river-oaks-car-care",
    "affordable-heating-air-simi",
    "thompsons-cooling-heating",
    "appliance-air-care-experts",
    "all-aire-heating-cooling",
    "harlen-johnson-hvac",
    "mba-mechanical-hvac-solar",
    "all-weather-air-dfw",
    "gravity-electric",
    "lone-wolf-electric",
  ],
  health: ["klinik", "natura-skin-clinic", "littlestar"],
  property: ["properti", "nusa-grove-residences", "ruangtumbuh-interior"],
  saas: [
    "leadloop-crm",
    "digicubes-sr12",
    "lakoku",
    "promotor-class",
    "nusantara-roastery-erp",
    "suryabeku-erp",
  ],
  fnb: ["banyu-villa", "kopi-pagi"],
  education: ["webinar-landing", "kelaspintar-ai"],
  business: [
    "company-profile",
    "lunaria-wedding",
    "satria-print",
    "mitra-legal",
    "zorro-rental",
    "fwk-leather",
  ],
};

const FILTER_TABS: {
  id: FilterGroupId;
  label: { id: string; en: string };
}[] = [
  { id: "all", label: { id: "Semua", en: "All" } },
  {
    id: "auto-hvac",
    label: { id: "Konsep Otomotif & HVAC AS", en: "US Auto & HVAC Concepts" },
  },
  {
    id: "us-redesign",
    label: { id: "Konsep Redesign AS", en: "US Redesign Concepts" },
  },
  {
    id: "health",
    label: { id: "Kesehatan & Klinik", en: "Health & Clinic" },
  },
  {
    id: "property",
    label: { id: "Properti & Interior", en: "Property & Interior" },
  },
  { id: "saas", label: { id: "SaaS & Aplikasi", en: "SaaS & Apps" } },
  {
    id: "fnb",
    label: { id: "F&B & Hospitality", en: "F&B & Hospitality" },
  },
  {
    id: "education",
    label: { id: "Edukasi & Konten", en: "Education & Content" },
  },
  {
    id: "business",
    label: { id: "Bisnis, B2B & Craft", en: "Business, B2B & Craft" },
  },
];

function getItemDemoPath(item: PortfolioItem, lang: "id" | "en"): string {
  if (item.demoPath.startsWith("http")) return item.demoPath;
  return routes.demoDetail(lang, item.slug);
}

function ShowcaseCard({
  item,
  index,
  lang,
}: {
  item: PortfolioItem;
  index: number;
  lang: "id" | "en";
}) {
  const isClient = item.slug === "digicubes-sr12";
  const isErp =
    item.slug === "nusantara-roastery-erp" ||
    item.slug === "suryabeku-erp";
  const casePath = routes.portfolioDetail(lang, item.slug);
  const demoPath = getItemDemoPath(item, lang);
  const isExternal = demoPath.startsWith("http");

  const openWebsiteLabel =
    lang === "id" ? "Buka Website" : "Open Website";
  const caseStudyLabel =
    lang === "id" ? "Studi Kasus" : "Case Study";
  const originLabel = isClient
    ? "Client Project"
    : isErp
      ? "Custom ERP System"
      : "Studio Showcase";

  return (
    <InteractivePlate
      as="article"
      data-portfolio-card=""
      accent={isClient ? "mint" : isErp ? "amber" : "petrol"}
      className={cn(
        "flex h-full flex-col rounded-xl border bg-av-surface shadow-card transition-shadow duration-300 hover:shadow-[0_22px_50px_-24px_rgba(13,17,22,0.28)]",
        isClient
          ? "border-petrol/45 ring-1 ring-mint-rim/40"
          : isErp
            ? "border-amber-500/40 ring-1 ring-amber-400/20"
            : "border-av-border hover:border-petrol/45",
      )}
    >
      <Link
        to={casePath}
        data-cursor="view"
        aria-label={`${caseStudyLabel}: ${pick(item.title, lang)}`}
        className="relative block overflow-hidden border-b border-av-border-soft bg-obsidian"
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={item.thumbnail}
            alt={pick(item.title, lang)}
            width={1600}
            height={1000}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.045]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-obsidian/15 opacity-70 transition-opacity duration-300 group-hover/plate:opacity-45"
        />
        <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md",
              isClient
                ? "border border-mint-glow/40 bg-obsidian/90 text-mint-glow"
                : isErp
                  ? "border border-amber-400/40 bg-obsidian/90 text-amber-300"
                  : "border border-white/20 bg-obsidian/80 text-[#F6F7F8]",
            )}
          >
            {isClient && <span className="h-1.5 w-1.5 rounded-full bg-mint-rim" />}
            {originLabel}
          </span>
          <span className="rounded border border-white/15 bg-obsidian/75 px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#CBD5DC] backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>

      <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-ink">
            {pick(item.categoryLabel, lang)}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-av-secondary">
            LIVE
          </span>
        </div>

        <h2 className="mt-2 font-onest text-lg font-bold leading-snug tracking-tight text-av-ink transition-colors group-hover/plate:text-petrol">
          {pick(item.title, lang)}
        </h2>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-av-secondary">
          {pick(item.summary, lang)}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags[lang].slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded border border-av-border-soft bg-editorial-paper px-2 py-0.5 font-mono text-[11px] font-medium text-petrol"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-av-border-soft pt-4 text-sm font-semibold">
          {isExternal ? (
            <a
              href={demoPath}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="demo"
              onClick={() =>
                trackEvent("demo_open", {
                  slug: item.slug,
                  location: "portfolio_card",
                })
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-obsidian px-3 py-1.5 text-xs font-semibold text-mint-glow transition-colors hover:bg-petrol hover:text-[#F6F7F8]"
            >
              {openWebsiteLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          ) : (
            <Link
              to={demoPath}
              data-cursor="demo"
              onClick={() =>
                trackEvent("demo_open", {
                  slug: item.slug,
                  location: "portfolio_card",
                })
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-obsidian px-3 py-1.5 text-xs font-semibold text-mint-glow transition-colors hover:bg-petrol hover:text-[#F6F7F8]"
            >
              {openWebsiteLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          )}

          <Link
            to={casePath}
            data-cursor="view"
            className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-av-secondary transition-colors hover:text-av-ink"
          >
            {caseStudyLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </InteractivePlate>
  );
}

export function PortfolioPage() {
  usePageMeta("portfolio", "portfolio");
  const { lang } = useLang();
  const [activeGroup, setActiveGroup] = useState<FilterGroupId>("all");
  const [spotlightHovered, setSpotlightHovered] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();

  const clientSpotlight = useMemo(
    () => portfolioItems.find((p) => p.slug === "digicubes-sr12"),
    [],
  );

  const erpSpotlights = useMemo(
    () =>
      (["suryabeku-erp", "nusantara-roastery-erp"] as const)
        .map((slug) => portfolioItems.find((p) => p.slug === slug))
        .filter((item): item is PortfolioItem => Boolean(item)),
    [],
  );

  const filteredItems = useMemo(() => {
    if (activeGroup === "all") return portfolioItems;
    const slugs = GROUP_SLUGS[activeGroup];
    return portfolioItems.filter((item) => slugs.includes(item.slug));
  }, [activeGroup]);

  useLayoutEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl || !canAnimate) return;

    const cards = gridEl.querySelectorAll<HTMLElement>("[data-portfolio-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.035,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
        },
      );
    }, gridRef);

    return () => {
      ctx.revert();
    };
  }, [activeGroup, canAnimate]);

  const countLabel =
    lang === "id"
      ? `${portfolioItems.length} demo, studi kasus & konsep`
      : `${portfolioItems.length} demos, case studies & concepts`;

  return (
    <PageShell headerTheme="dark">
      <section
        data-surface="obsidian"
        className="relative overflow-x-clip border-b border-mint-rim/15 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
      >
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 opacity-85"
        />
        <AmbientHorizonLayer intensity={0.62} />
        <Container className="relative z-10 pb-12 pt-12 sm:pb-16 sm:pt-16 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-rim" />
              {lang === "id"
                ? "Portfolio & Website Aktif"
                : "Portfolio & Live Builds"}
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="rounded border border-mint-rim/30 bg-petrol-deep/80 px-2.5 py-1 text-mint-glow">
                {countLabel}
              </span>
              <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1 text-[#CBD5DC]">
                {lang === "id" ? "1 Produksi Klien" : "1 Client Production"}
              </span>
            </div>
          </div>

          <KineticText
            as="h1"
            immediate
            className="mt-5 max-w-[20ch] font-onest text-display-lg font-bold tracking-[-0.035em] text-[#F6F7F8]"
          >
            {lang === "id"
              ? `${portfolioItems.length} website, sistem digital, dan konsep desain yang bisa Anda coba langsung.`
              : `${portfolioItems.length} websites, digital systems, and design concepts you can explore directly.`}
          </KineticText>

          <div className="mt-8 grid gap-6 border-t border-mint-rim/15 pt-7 md:grid-cols-12">
            <p className="max-w-[60ch] text-base leading-relaxed text-[#CBD5DC] md:col-span-7">
              {lang === "id"
                ? "Setiap entri di bawah dapat dibuka sebagai website interaktif penuh—lengkap dengan navigasi, kalkulator, katalog, dan alur booking—serta studi kasus di balik arsitekturnya."
                : "Every entry opens as a full interactive website—with real navigation, calculators, catalogs, and booking flows—paired with its architectural case study."}
            </p>
            <p className="max-w-[52ch] text-sm leading-relaxed text-[#94A8B3] md:col-span-5">
              {lang === "id"
                ? "Entri berlabel Client Project adalah platform produksi aktif milik klien nyata, sedangkan Studio Showcase & Custom ERP menampilkan standar sistem siap pakai per industri."
                : "Client Project entries are live production systems built for real clients, while Studio Showcase & Custom ERP entries demonstrate production-ready flows."}
            </p>
          </div>
        </Container>
      </section>

      {(clientSpotlight || erpSpotlights.length > 0) && activeGroup === "all" && (
        <section
          data-surface="obsidian"
          className="border-b border-mint-rim/15 bg-petrol-deep text-[#F6F7F8]"
        >
          <Container className="py-10 lg:py-14">
            {clientSpotlight && (
              <InteractivePlate
                as="div"
                maxTilt={2.2}
                liftY={-2}
                accent="mint"
                onHoverChange={setSpotlightHovered}
                className="rounded-2xl border border-mint-rim/25 bg-obsidian/90 p-5 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.75)] sm:p-8"
              >
                <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-45" />
                <div className="relative z-20 grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div
                      data-cursor="demo"
                      className="overflow-hidden rounded-xl border border-mint-rim/20 bg-petrol-deep shadow-2xl"
                    >
                      <ShaderSpotlightMedia
                        src={clientSpotlight.thumbnail}
                        alt={pick(clientSpotlight.title, lang)}
                        isHovered={spotlightHovered}
                        accentColor="#93C4CD"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 rounded border border-mint-glow/35 bg-mint-glow/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-mint-glow">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-mint-rim"
                        aria-hidden
                      />
                      {lang === "id"
                        ? "Client Project · Produksi Aktif"
                        : "Client Project · Live Production"}
                    </div>
                    <h2 className="mt-4 font-onest text-2xl font-bold tracking-tight text-[#F6F7F8] sm:text-3xl">
                      {pick(clientSpotlight.title, lang)}
                    </h2>
                    <p className="mt-2 font-mono text-xs uppercase tracking-wider text-mint-rim">
                      {pick(clientSpotlight.niche, lang)}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5DC]">
                      {pick(clientSpotlight.summary, lang)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {clientSpotlight.tags[lang].slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-mint-rim/20 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#CBD5DC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold">
                      <MagneticButton>
                        <Link
                          to={routes.demoDetail(lang, clientSpotlight.slug)}
                          data-cursor="demo"
                          onClick={() =>
                            trackEvent("demo_open", {
                              slug: clientSpotlight.slug,
                              location: "portfolio_spotlight",
                            })
                          }
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-mint-glow px-5 py-2.5 text-obsidian transition-colors hover:bg-[#B8DDE4]"
                        >
                          {lang === "id" ? "Buka Website" : "Open Website"}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </MagneticButton>
                      <Link
                        to={routes.portfolioDetail(lang, clientSpotlight.slug)}
                        data-cursor="view"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-[#F6F7F8] transition-colors hover:text-mint-glow"
                      >
                        {lang === "id"
                          ? "Baca Studi Kasus"
                          : "Read Case Study"}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </InteractivePlate>
            )}

            {erpSpotlights.length > 0 && (
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {erpSpotlights.map((erpItem) => {
                  const isSuryaBeku = erpItem.slug === "suryabeku-erp";
                  return (
                    <div
                      key={erpItem.id}
                      className="flex flex-col justify-between overflow-hidden rounded-xl border border-amber-400/25 bg-obsidian/75 p-5 transition-colors hover:border-amber-400/45 sm:p-6"
                    >
                      <div className="grid items-start gap-5 sm:grid-cols-12">
                        <div className="sm:col-span-5">
                          <Link
                            to={routes.demoDetail(lang, erpItem.slug)}
                            data-cursor="demo"
                            className="block overflow-hidden rounded-lg border border-amber-400/25 bg-petrol-deep"
                          >
                            <img
                              src={erpItem.thumbnail}
                              alt={pick(erpItem.title, lang)}
                              width={1600}
                              height={1000}
                              loading="eager"
                              decoding="async"
                              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                            />
                          </Link>
                        </div>
                        <div className="min-w-0 sm:col-span-7">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                              <Cpu className="h-3.5 w-3.5" aria-hidden />
                              {lang === "id"
                                ? "Featured Custom ERP"
                                : "Featured Custom ERP"}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#CBD5DC]">
                              <Sparkles className="h-3 w-3 text-mint-rim" aria-hidden />
                              {isSuryaBeku
                                ? lang === "id"
                                  ? "8 Divisi · 7 BOM · IoT & PP 55/2022"
                                  : "8 Divisions · 7 BOMs · IoT & Tax"
                                : "PP 55/2022 · 8 BOM · Batch QC"}
                            </span>
                          </div>
                          <h3 className="mt-3 font-onest text-lg font-bold tracking-tight text-[#F6F7F8] sm:text-xl">
                            {pick(erpItem.title, lang)}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#CBD5DC]">
                            {pick(erpItem.summary, lang)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-sm font-semibold">
                        <Link
                          to={routes.demoDetail(lang, erpItem.slug)}
                          data-cursor="demo"
                          onClick={() =>
                            trackEvent("demo_open", {
                              slug: erpItem.slug,
                              location: "portfolio_erp_spotlight",
                            })
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-400/15 px-4 py-2 text-amber-200 transition-colors hover:bg-amber-400/25"
                        >
                          {lang === "id"
                            ? "Buka Simulasi ERP"
                            : "Open ERP Simulation"}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </Link>
                        <Link
                          to={routes.portfolioDetail(lang, erpItem.slug)}
                          data-cursor="view"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-[#F6F7F8] transition-colors hover:text-mint-glow"
                        >
                          {lang === "id" ? "Bedah Arsitektur" : "View Case Study"}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Container>
        </section>
      )}

      <section className="bg-editorial-paper py-12 lg:py-16">
        <Container>
          <div className="flex flex-col gap-4 border-b border-av-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={
                lang === "id"
                  ? "Filter industri portfolio"
                  : "Portfolio industry filter"
              }
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeGroup === tab.id;
                const count =
                  tab.id === "all"
                    ? portfolioItems.length
                    : GROUP_SLUGS[tab.id].length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGroup(tab.id)}
                    className={cn(
                      "inline-flex min-h-[42px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "border-obsidian bg-obsidian text-mint-glow shadow-sm"
                        : "border-av-border bg-av-surface text-av-secondary hover:border-petrol hover:text-av-ink",
                    )}
                  >
                    <span>{tab.label[lang]}</span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
                        isActive
                          ? "bg-mint-glow/15 text-mint-glow"
                          : "bg-av-canvas text-av-secondary",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-petrol">
              <Layers className="h-3.5 w-3.5 text-teal-ink" aria-hidden />
              {lang === "id"
                ? `Menampilkan ${filteredItems.length} proyek`
                : `Showing ${filteredItems.length} projects`}
            </p>
          </div>

          <div
            ref={gridRef}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item, idx) => (
              <ShowcaseCard key={item.id} item={item} index={idx} lang={lang} />
            ))}
          </div>
        </Container>
      </section>

      <ConsultationCTA location="portfolio_page" />
    </PageShell>
  );
}

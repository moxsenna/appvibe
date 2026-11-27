import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { ConsultationCTA } from "@/components/sections/ConsultationCTA";
import { portfolioItems } from "@/data/portfolio";
import type { PortfolioItem } from "@/types/portfolio";
import { routes } from "@/lib/routes";
import { usePageMeta } from "@/i18n/use-page-meta";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/home/work-ui";
import { trackEvent } from "@/lib/analytics";

type FilterGroupId =
  | "all"
  | "health"
  | "property"
  | "saas"
  | "fnb"
  | "education"
  | "business";

const GROUP_SLUGS: Record<Exclude<FilterGroupId, "all">, string[]> = {
  health: ["klinik", "natura-skin-clinic", "littlestar"],
  property: ["properti", "nusa-grove-residences", "ruangtumbuh-interior"],
  saas: ["leadloop-crm", "digicubes-sr12", "lakoku", "promotor-class"],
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
  const casePath = routes.portfolioDetail(lang, item.slug);
  const demoPath = getItemDemoPath(item, lang);
  const isExternal = demoPath.startsWith("http");

  const openWebsiteLabel =
    lang === "id" ? "Buka Website" : "Open Website";
  const caseStudyLabel =
    lang === "id" ? "Studi Kasus" : "Case Study";
  const originLabel = isClient
    ? "Client Project"
    : "Studio Showcase";

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-[6px] border bg-av-surface transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover",
        isClient
          ? "border-av-ink ring-1 ring-av-ink/10"
          : "border-av-border",
      )}
    >
      <div className="relative overflow-hidden border-b border-av-border-soft">
        <ProjectVisual
          src={item.thumbnail}
          alt={pick(item.title, lang)}
          aspect="aspect-[16/10]"
          eager={index < 3}
          className="rounded-none border-0"
        />
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              "rounded-[3px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] shadow-sm backdrop-blur-sm",
              isClient
                ? "bg-av-ink text-white"
                : "border border-av-border bg-white/95 text-av-ink",
            )}
          >
            {originLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-av-signal">
            {pick(item.categoryLabel, lang)}
          </p>
          <span className="font-mono text-[11px] text-av-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-av-ink transition-colors group-hover:text-av-signal">
          {pick(item.title, lang)}
        </h2>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-av-secondary">
          {pick(item.summary, lang)}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tags[lang].slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-[3px] border border-av-border-soft bg-av-canvas px-2 py-0.5 text-[11px] font-medium text-av-secondary"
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
              onClick={() =>
                trackEvent("demo_open", {
                  slug: item.slug,
                  location: "portfolio_card",
                })
              }
              className="inline-flex min-h-[36px] items-center gap-1 text-av-ink transition-colors hover:text-av-signal"
            >
              {openWebsiteLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <Link
              to={demoPath}
              onClick={() =>
                trackEvent("demo_open", {
                  slug: item.slug,
                  location: "portfolio_card",
                })
              }
              className="inline-flex min-h-[36px] items-center gap-1 text-av-ink transition-colors hover:text-av-signal"
            >
              {openWebsiteLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          )}

          <Link
            to={casePath}
            className="inline-flex min-h-[36px] items-center gap-1 text-av-secondary transition-colors hover:text-av-ink"
          >
            {caseStudyLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PortfolioPage() {
  usePageMeta("portfolio", "portfolio");
  const { lang } = useLang();
  const [activeGroup, setActiveGroup] = useState<FilterGroupId>("all");

  const clientSpotlight = useMemo(
    () => portfolioItems.find((p) => p.slug === "digicubes-sr12"),
    [],
  );

  const filteredItems = useMemo(() => {
    if (activeGroup === "all") return portfolioItems;
    const slugs = GROUP_SLUGS[activeGroup];
    return portfolioItems.filter((item) => slugs.includes(item.slug));
  }, [activeGroup]);

  const countLabel =
    lang === "id"
      ? `${portfolioItems.length} website aktif & studi kasus`
      : `${portfolioItems.length} live websites & case studies`;

  return (
    <PageShell>
      <section className="border-b border-av-border">
        <Container className="pb-10 pt-12 sm:pt-16">
          <div className="flex items-baseline justify-between gap-6 anim-rise ad-1">
            <p className="av-eyebrow">
              {lang === "id" ? "Portfolio & Website Aktif" : "Portfolio & Live Builds"}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-av-muted">
              {countLabel}
            </p>
          </div>
          <h1 className="mt-4 max-w-[18ch] font-display text-display-lg font-normal tracking-tight text-av-ink anim-rise ad-2">
            {lang === "id"
              ? "20 website bisnis & sistem digital yang bisa Anda coba langsung."
              : "20 live business websites & digital systems you can explore directly."}
          </h1>
          <div className="mt-6 grid gap-6 border-t border-av-border pt-6 md:grid-cols-12 anim-rise ad-3">
            <p className="max-w-[62ch] text-base leading-relaxed text-av-text md:col-span-7">
              {lang === "id"
                ? "Setiap entri di bawah dapat dibuka sebagai website interaktif penuh—lengkap dengan navigasi, kalkulator, katalog, dan alur booking—serta studi kasus di balik arsitekturnya."
                : "Every entry opens as a full interactive website—with real navigation, calculators, catalogs, and booking flows—paired with its architectural case study."}
            </p>
            <p className="max-w-[52ch] text-sm leading-relaxed text-av-secondary md:col-span-5">
              {lang === "id"
                ? "Entri berlabel Client Project adalah platform produksi aktif milik klien nyata, sedangkan Studio Showcase menampilkan standar desain dan workflow siap pakai per industri."
                : "Client Project entries are live production systems built for clients, while Studio Showcase entries demonstrate production-ready industry flows."}
            </p>
          </div>
        </Container>
      </section>

      {clientSpotlight && activeGroup === "all" && (
        <section className="border-b border-av-border bg-av-surface">
          <Container className="py-10 lg:py-12">
            <Reveal>
              <div className="grid items-center gap-8 rounded-[6px] border border-av-ink/20 bg-av-canvas p-5 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ProjectVisual
                    src={clientSpotlight.thumbnail}
                    alt={pick(clientSpotlight.title, lang)}
                    eager
                    aspect="aspect-[16/10]"
                  />
                </div>
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 rounded-[3px] bg-av-ink px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                    <ShieldCheck className="h-3.5 w-3.5 text-av-signal-on-dark" aria-hidden />
                    {lang === "id"
                      ? "Client Project · Produksi Aktif"
                      : "Client Project · Live Production"}
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-normal tracking-tight text-av-ink sm:text-3xl">
                    {pick(clientSpotlight.title, lang)}
                  </h2>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-av-signal">
                    {pick(clientSpotlight.niche, lang)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-av-text">
                    {pick(clientSpotlight.summary, lang)}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
                    <Link
                      to={routes.demoDetail(lang, clientSpotlight.slug)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded bg-av-ink px-4 py-2 text-white transition-colors hover:bg-black"
                    >
                      {lang === "id" ? "Buka Website" : "Open Website"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link
                      to={routes.portfolioDetail(lang, clientSpotlight.slug)}
                      className="inline-flex min-h-[44px] items-center gap-1 text-av-ink transition-colors hover:text-av-signal"
                    >
                      {lang === "id" ? "Baca Studi Kasus" : "Read Case Study"}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="bg-av-canvas py-12 lg:py-16">
        <Container>
          <div className="flex flex-col gap-4 border-b border-av-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={lang === "id" ? "Filter industri portfolio" : "Portfolio industry filter"}>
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
                      "inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border px-3.5 py-1.5 text-sm font-medium transition-colors",
                      isActive
                        ? "border-av-ink bg-av-ink text-white"
                        : "border-av-border bg-av-surface text-av-secondary hover:border-av-ink hover:text-av-ink",
                    )}
                  >
                    <span>{tab.label[lang]}</span>
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isActive ? "text-av-dark-body" : "text-av-muted",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-av-muted">
              <Layers className="h-3.5 w-3.5" aria-hidden />
              {lang === "id"
                ? `Menampilkan ${filteredItems.length} proyek`
                : `Showing ${filteredItems.length} projects`}
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <ShowcaseCard
                key={item.id}
                item={item}
                index={idx}
                lang={lang}
              />
            ))}
          </div>
        </Container>
      </section>

      <ConsultationCTA location="portfolio_page" />
    </PageShell>
  );
}

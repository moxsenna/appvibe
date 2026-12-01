import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useViewTransitionState } from "react-router-dom";
import type { DemoItem } from "@/types/demo";
import { Badge } from "@/components/ui/Badge";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { useDict } from "@/i18n/use-dict";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/cn";

type DemoCardProps = {
  item: DemoItem;
};

const STATUS_BADGE_CONTRAST: Record<DemoItem["status"], string> = {
  live: "!border-emerald-200 !bg-emerald-50/95 !text-emerald-900 shadow-sm",
  template: "!border-av-border !bg-white/95 !text-av-ink shadow-sm",
  "coming-soon": "!border-amber-200 !bg-amber-50/95 !text-amber-900 shadow-sm",
  draft: "!border-av-border !bg-av-canvas/95 !text-av-ink shadow-sm",
};

export function DemoCard({ item }: DemoCardProps) {
  const { lang } = useLang();
  const { common } = useDict();
  const demoHref = routes.demoDetail(lang, item.slug);
  const caseHref = routes.portfolioDetail(lang, item.relatedCaseStudySlug);
  const portfolioMatch = getPortfolioBySlug(item.relatedCaseStudySlug);

  const isTransitioning = useViewTransitionState(demoHref);
  const vtCoverName = isTransitioning ? `demo-cover-${item.slug}` : undefined;
  const vtTitleName = isTransitioning ? `demo-title-${item.slug}` : undefined;

  const isClient = item.slug === "digicubes-sr12";
  const isErp =
    item.slug === "nusantara-roastery-erp" ||
    item.slug === "suryabeku-erp";
  const brandName = pick(item.brandName, lang);
  const statusLabel = common.demoStatus?.[item.status] ?? item.status;

  return (
    <InteractivePlate
      as="article"
      data-demo-card=""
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
        to={demoHref}
        viewTransition
        data-cursor="demo"
        onClick={() =>
          trackEvent("demo_open", {
            slug: item.slug,
            location: "demo_card",
            deferred: false,
          })
        }
        className="relative block overflow-hidden border-b border-av-border-soft"
        style={{
          backgroundColor: item.brandColor,
          ...(vtCoverName ? { viewTransitionName: vtCoverName } : null),
        }}
      >
        {portfolioMatch?.thumbnail ? (
          <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian">
            <img
              src={portfolioMatch.thumbnail}
              alt={pick(item.title, lang)}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.045]"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/10] items-end justify-between gap-4 px-5 pb-5 pt-10">
            <p className="font-display text-2xl font-normal tracking-tight text-white">
              {brandName}
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-obsidian/20"
        />

        <div className="pointer-events-none absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          {isClient ? (
            <span className="inline-flex items-center gap-1.5 rounded border border-mint-glow/40 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-mint-glow backdrop-blur-md">
              <ShieldCheck className="h-3 w-3 text-mint-rim" aria-hidden />
              Client Project
            </span>
          ) : (
            <span className="rounded border border-white/20 bg-obsidian/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#F6F7F8] backdrop-blur-md">
              {pick(item.categoryLabel, lang)}
            </span>
          )}
          <Badge
            variant="gray"
            className={STATUS_BADGE_CONTRAST[item.status]}
          >
            {statusLabel}
          </Badge>
        </div>

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-onest text-base font-bold tracking-tight text-white drop-shadow-sm">
              {brandName}
            </p>
          </div>
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/25 bg-obsidian/70 font-mono text-[11px] font-semibold text-white backdrop-blur-md"
            style={{ borderColor: item.accentColor }}
          >
            {brandName.slice(0, 2).toUpperCase()}
          </span>
        </div>
      </Link>

      <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-ink">
          {pick(item.niche, lang)}
        </p>
        <h3
          className="mt-1.5 font-onest text-lg font-bold tracking-tight text-av-ink transition-colors group-hover/plate:text-petrol"
          style={vtTitleName ? { viewTransitionName: vtTitleName } : undefined}
        >
          {pick(item.title, lang)}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-av-secondary">
          {pick(item.summary, lang)}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags[lang].slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded border border-av-border-soft bg-editorial-paper px-2 py-0.5 font-mono text-[11px] font-medium text-petrol"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-av-border-soft pt-4">
          <Link
            to={demoHref}
            viewTransition
            data-cursor="demo"
            onClick={() =>
              trackEvent("demo_open", {
                slug: item.slug,
                location: "demo_card",
                deferred: false,
              })
            }
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-obsidian px-3.5 py-1.5 text-xs font-semibold text-mint-glow transition-colors hover:bg-petrol hover:text-[#F6F7F8]"
          >
            <Sparkles className="h-3.5 w-3.5 text-mint-rim" aria-hidden />
            {common.cta.openDemo}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <Link
            to={caseHref}
            data-cursor="view"
            className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-av-secondary transition-colors hover:text-av-ink"
          >
            {lang === "id" ? "Studi Kasus" : "Case Study"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </InteractivePlate>
  );
}

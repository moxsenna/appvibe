import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { industries } from "@/data/industries";
import { portfolioItems } from "@/data/portfolio";
import { services } from "@/data/services";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import { routes } from "@/lib/routes";
import { buildWhatsAppUrl, getServiceMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { useDict } from "@/i18n/use-dict";
import { pick } from "@/i18n/localized";
import { cn } from "@/lib/cn";
import { gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";
import type { IndustryCategory } from "@/components/industries/IndustriesFilter";

type IndustriesGridProps = {
  filter: IndustryCategory;
};

const categoryMapping: Record<string, IndustryCategory> = {
  "jasa-profesional": "jasa",
  klinik: "kesehatan",
  properti: "properti",
  edukasi: "edukasi",
  "personal-brand": "edukasi",
  umkm: "umkm",
  restoran: "umkm",
  travel: "travel",
};

export function IndustriesGrid({ filter }: IndustriesGridProps) {
  const { lang } = useLang();
  const dict = useDict();
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();

  const filtered =
    filter === "all"
      ? industries
      : industries.filter((i) => categoryMapping[i.id] === filter);

  useLayoutEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl || !canAnimate || filtered.length === 0) return;

    const cards = gridEl.querySelectorAll<HTMLElement>("[data-industry-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.045,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
        },
      );
    }, gridRef);

    return () => {
      ctx.revert();
    };
  }, [filter, filtered.length, canAnimate]);

  if (filtered.length === 0) {
    return (
      <p className="rounded-xl border border-av-border bg-av-surface px-6 py-10 text-center text-base font-medium text-av-ink">
        {dict.pages.industries.noResults}
      </p>
    );
  }

  return (
    <div ref={gridRef} className="grid gap-6 md:grid-cols-2">
      {filtered.map((industry, index) => {
        const isHighlighted = focusedId === industry.id;
        const waUrl = buildWhatsAppUrl(
          getServiceMessage(lang, pick(industry.name, lang)),
        );

        return (
          <InteractivePlate
            key={industry.id}
            as="article"
            data-industry-card=""
            accent={isHighlighted ? "mint" : "petrol"}
            maxTilt={3}
            liftY={-3}
            onMouseEnter={() => setFocusedId(industry.id)}
            onMouseLeave={() => setFocusedId(null)}
            className={cn(
              "flex flex-col justify-between rounded-xl border bg-av-surface p-6 shadow-card transition-all duration-300 sm:p-7",
              isHighlighted
                ? "border-petrol/60 shadow-[0_20px_48px_-22px_rgba(13,17,22,0.22)]"
                : "border-av-border hover:border-petrol/45",
            )}
          >
            <div className="relative z-20">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-obsidian font-mono text-xs font-semibold text-mint-glow">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-onest text-xl font-bold tracking-tight text-av-ink">
                    {pick(industry.name, lang)}
                  </h3>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {industry.suitableServices.map((svcId) => {
                    const svc = services.find((s) => s.id === svcId);
                    if (!svc) return null;
                    return (
                      <Link
                        key={svcId}
                        to={`${routes.services(lang)}#layanan-${svcId}`}
                        data-cursor="view"
                        className="rounded border border-av-border bg-editorial-paper px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-petrol transition-colors hover:border-petrol hover:bg-mint-glow/20"
                      >
                        {svc.title[lang].split("/")[0].trim()}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-av-border-soft bg-av-canvas p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-av-secondary">
                    {dict.pages.industries.problemLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-av-secondary">
                    {pick(industry.problem, lang)}
                  </p>
                </div>
                <div className="rounded-lg border border-petrol/20 border-l-4 border-l-teal-ink bg-editorial-paper/75 p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-ink">
                    {dict.pages.industries.solutionLabel}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-av-ink">
                    {pick(industry.recommendedSolution, lang)}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-20 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-av-border-soft pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {industry.relatedPortfolioSlugs.map((slug) => {
                  const related = portfolioItems.find((p) => p.slug === slug);
                  if (!related) return null;
                  return (
                    <Link
                      key={slug}
                      to={routes.portfolioDetail(lang, slug)}
                      data-cursor="view"
                      onClick={() =>
                        trackEvent("industry_card_click", {
                          industry: industry.id,
                          portfolio: slug,
                        })
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-petrol transition-colors hover:text-teal-ink"
                    >
                      {pick(related.title, lang).slice(0, 34)}…
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  );
                })}
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="cta"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "industry_card",
                    industry: industry.id,
                  })
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-obsidian px-3 py-1.5 text-xs font-semibold text-mint-glow transition-colors hover:bg-petrol hover:text-[#F6F7F8]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                {lang === "id" ? "Diskusi" : "Discuss"}
              </a>
            </div>
          </InteractivePlate>
        );
      })}
    </div>
  );
}

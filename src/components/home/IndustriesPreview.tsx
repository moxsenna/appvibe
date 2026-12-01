import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { KineticText } from "@/components/motion/KineticText";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { homeIndustriesHeader } from "@/data/home";
import { industries } from "@/data/industries";
import { portfolioItems } from "@/data/portfolio";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ensureMotionPlugins, gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";
import { routes } from "@/lib/routes";
import { playUiClick, playUiHover } from "@/lib/sound";

export function IndustriesPreview() {
  const { lang } = useLang();
  const { canAnimate, finePointer } = useMotionCapabilities();
  const listRef = useRef<HTMLUListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const glideToYRef = useRef<((y: number) => void) | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const preview = industries.slice(0, 6);
  const isId = lang === "id";

  useLayoutEffect(() => {
    const listEl = listRef.current;
    const previewEl = previewCardRef.current;
    if (!listEl) return;

    ensureMotionPlugins();

    const ctx = gsap.context(() => {
      if (previewEl && canAnimate && finePointer) {
        glideToYRef.current = gsap.quickTo(previewEl, "y", {
          duration: 0.42,
          ease: "power3.out",
        });
      }

      if (canAnimate) {
        const rows = Array.from(listEl.querySelectorAll<HTMLElement>("[data-industry-row]"));
        if (rows.length > 0) {
          // Keep rows visible cleanly from t=0 (never hide at opacity: 0!)
          gsap.fromTo(
            rows,
            { y: 10, opacity: 0.96 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.04,
              ease: STUDIO_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: listEl,
                start: "top 97%",
                once: true,
              },
            },
          );
        }
      }
    }, listRef);

    return () => {
      glideToYRef.current = null;
      ctx.revert();
    };
  }, [canAnimate, finePointer, lang]);

  const handleRowActivate = (idx: number, rowEl?: HTMLElement | null) => {
    if (idx !== activeIdx) {
      playUiHover();
    }
    setActiveIdx(idx);

    const railEl = railRef.current;
    const previewEl = previewCardRef.current;
    if (railEl && previewEl && rowEl && glideToYRef.current) {
      const targetCenter = rowEl.offsetTop + rowEl.offsetHeight * 0.5 - previewEl.offsetHeight * 0.5;
      const maxTravel = Math.max(0, railEl.clientHeight - previewEl.offsetHeight);
      const clamped = Math.max(0, Math.min(maxTravel, targetCenter));
      glideToYRef.current(clamped);
    }
  };

  const activeIndustry = preview[activeIdx] ?? preview[0];
  const activeRelated = activeIndustry
    ? (activeIndustry.relatedPortfolioSlugs ?? [])
        .map((slug) => portfolioItems.find((p) => p.slug === slug))
        .filter(Boolean)[0]
    : undefined;

  return (
    <section
      id="industri"
      className="scroll-mt-28 border-t border-[#1F3F47]/14 bg-[#F6F7F8] text-[#12161B]"
      aria-labelledby="industries-preview-title"
    >
      <Container className="py-20 lg:py-28">
        <div className="flex flex-col gap-6 border-b border-[#1F3F47]/14 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink">
              {pick(homeIndustriesHeader.eyebrow, lang)}
            </p>
            <h2
              id="industries-preview-title"
              className="mt-2 py-0.5 font-onest text-[clamp(2rem,4.1vw,3.65rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[#12161B]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {pick(homeIndustriesHeader.title, lang)}
              </KineticText>
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#3A3F45]">
              {pick(homeIndustriesHeader.desc, lang)}
            </p>
          </div>

          <Link
            to={routes.industries(lang)}
            data-cursor="explore"
            onClick={() => playUiClick()}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[2px] border border-[#1F3F47]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#12161B] transition-colors hover:border-[#1F3F47] hover:bg-[#1F3F47] hover:text-[#F6F7F8] lg:self-end"
          >
            {isId ? `Lihat ${industries.length} industri` : `All ${industries.length} industries`}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ul ref={listRef} className="border-b border-[#1F3F47]/14" role="list">
              {preview.map((industry, idx) => {
                const isActive = idx === activeIdx;
                const related = (industry.relatedPortfolioSlugs ?? [])
                  .map((slug) => portfolioItems.find((p) => p.slug === slug))
                  .filter(Boolean)[0];

                return (
                  <li
                    key={industry.id}
                    data-industry-row
                    className={cn(
                      "group relative border-t border-[#1F3F47]/14 transition-colors duration-200",
                      isActive ? "bg-white/95" : "hover:bg-white/65",
                    )}
                    onMouseEnter={(e) => handleRowActivate(idx, e.currentTarget)}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#2F5F68] transition-transform duration-300",
                        isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100",
                      )}
                    />

                    <div className="flex items-center justify-between gap-4 py-4 pl-4 pr-2 sm:py-5 sm:pl-5">
                      <button
                        type="button"
                        data-cursor="explore"
                        aria-pressed={isActive}
                        aria-controls="industry-telemetry-preview"
                        onFocus={(e) => handleRowActivate(idx, e.currentTarget.closest("li"))}
                        onClick={(e) => {
                          playUiClick();
                          handleRowActivate(idx, e.currentTarget.closest("li"));
                        }}
                        className="flex min-w-0 flex-1 items-center gap-4 text-left sm:gap-6"
                      >
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] font-mono text-xs font-semibold tabular-nums transition-colors",
                            isActive
                              ? "bg-[#1F3F47] text-[#F6F7F8]"
                              : "border border-[#1F3F47]/20 bg-white text-[#2F5F68]",
                          )}
                        >
                          0{idx + 1}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block font-onest text-[clamp(1.18rem,2vw,1.65rem)] font-bold leading-tight tracking-[-0.025em] text-[#12161B] transition-transform duration-300",
                              isActive && "translate-x-1.5 text-[#0D1116]",
                            )}
                          >
                            {pick(industry.name, lang)}
                          </span>
                          <span className="mt-1 hidden truncate font-mono text-[11px] uppercase tracking-[0.08em] text-[#4B5057] sm:block">
                            {isId ? "Fokus:" : "Focus:"} {pick(industry.problem, lang)}
                          </span>
                        </span>
                      </button>

                      {related && (
                        <Link
                          to={routes.portfolioDetail(lang, related.slug)}
                          data-cursor="view"
                          aria-label={`${pick(industry.name, lang)} — ${pick(related.title, lang)}`}
                          onClick={() => {
                            playUiClick();
                            trackEvent("industry_card_click", { industry: industry.id });
                          }}
                          className={cn(
                            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border transition-colors",
                            isActive
                              ? "border-[#1F3F47] bg-[#1F3F47] text-[#F6F7F8]"
                              : "border-[#1F3F47]/20 bg-white text-[#12161B] hover:border-[#1F3F47] hover:bg-[#1F3F47] hover:text-[#F6F7F8]",
                          )}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>

                    {isActive && (
                      <div className="border-t border-[#1F3F47]/12 bg-white px-4 pb-4 pt-3 lg:hidden">
                        <p className="text-xs leading-relaxed text-[#3A3F45]">
                          <strong className="mr-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#4B5057]">
                            {isId ? "Masalah:" : "Problem:"}
                          </strong>
                          {pick(industry.problem, lang)}
                        </p>
                        <p className="mt-2.5 border-t border-[#1F3F47]/12 pt-2.5 text-xs leading-relaxed text-[#12161B]">
                          <strong className="mb-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#2F5F68]">
                            {isId ? "Solusi Sistem" : "System Solution"}
                          </strong>
                          {pick(industry.recommendedSolution, lang)}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            ref={railRef}
            className="relative hidden lg:col-span-5 lg:block"
          >
            {activeIndustry && (
              <div
                ref={previewCardRef}
                id="industry-telemetry-preview"
                data-surface="obsidian"
                aria-live="polite"
                className="relative rounded-[2px] border border-[#7FB3BC]/28 bg-[#131A22] p-6 text-[#F6F7F8] shadow-[0_28px_70px_-32px_rgba(13,17,22,0.75)] will-change-transform"
              >
                <span className="arch-bracket arch-bracket--tl text-mint-rim/65" aria-hidden="true" />
                <span className="arch-bracket arch-bracket--tr text-mint-rim/65" aria-hidden="true" />
                <span className="arch-bracket arch-bracket--bl text-mint-rim/65" aria-hidden="true" />
                <span className="arch-bracket arch-bracket--br text-mint-rim/65" aria-hidden="true" />

                <div className="flex items-center justify-between gap-2 border-b border-mint-rim/18 pb-3.5 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="inline-flex items-center gap-2 text-mint-glow">
                    <Layers className="h-3.5 w-3.5 text-mint-rim" aria-hidden="true" />
                    <TextScramble
                      text={`SECTOR // 0${activeIdx + 1}`}
                      trigger="mount"
                      duration={340}
                    />
                  </span>
                  <span className="text-[#94A8B3]">
                    {activeRelated ? pick(activeRelated.categoryLabel, lang) : isId ? "Blueprint" : "Blueprint"}
                  </span>
                </div>

                {activeRelated && (
                  <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-[2px] border border-mint-rim/20 bg-[#0D1116]">
                    <img
                      src={activeRelated.thumbnail}
                      alt={pick(activeRelated.title, lang)}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(13,17,22,0.10) 0%, rgba(13,17,22,0.80) 100%)",
                      }}
                    />
                    <span className="absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-[0.12em] text-mint-glow">
                      {pick(activeRelated.title, lang)}
                    </span>
                  </div>
                )}

                <h3 className="mt-5 font-onest text-2xl font-bold tracking-tight text-white">
                  {pick(activeIndustry.name, lang)}
                </h3>

                <div className="mt-4 space-y-3.5">
                  <div className="border-l border-[#7FB3BC]/30 pl-3.5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#94A8B3]">
                      {isId ? "MASALAH OPERASIONAL" : "OPERATIONAL BOTTLENECK"}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-[#CBD5DC]">
                      {pick(activeIndustry.problem, lang)}
                    </p>
                  </div>

                  <div className="border-t border-mint-rim/18 bg-[#0D1116]/90 p-3.5">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-mint-glow">
                      <span className="h-1.5 w-1.5 rotate-45 bg-mint-glow" aria-hidden="true" />
                      {isId ? "ARSITEKTUR SOLUSI APPVIBE" : "APPVIBE SYSTEM SOLUTION"}
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F6F7F8]">
                      {pick(activeIndustry.recommendedSolution, lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-mint-rim/18 pt-4">
                  {activeRelated ? (
                    <Link
                      to={routes.portfolioDetail(lang, activeRelated.slug)}
                      data-cursor="view"
                      onClick={() => {
                        playUiClick();
                        trackEvent("industry_card_click", { industry: activeIndustry.id });
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-mint-glow px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#0D1116] transition-colors hover:bg-white"
                    >
                      {isId ? "Lihat Studi Kasus" : "View Case Study"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}

                  <Link
                    to={routes.industries(lang)}
                    data-cursor="explore"
                    onClick={() => playUiClick()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#CBD5DC] transition-colors hover:text-mint-glow"
                  >
                    {isId ? "Semua sektor" : "All sectors"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

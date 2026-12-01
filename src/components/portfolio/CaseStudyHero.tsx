import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Layers, ShieldCheck } from "lucide-react";
import type { PortfolioItem } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import {
  AmbientHorizonLayer,
  ShaderSpotlightMedia,
} from "@/components/portfolio/ShaderSpotlightMedia";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import { ProjectStatus } from "@/components/home/work-ui";

type CaseStudyHeroProps = {
  item: PortfolioItem;
};

export function CaseStudyHero({ item }: CaseStudyHeroProps) {
  const { lang, dict } = useLang();
  const [stageHovered, setStageHovered] = useState(false);

  const isClient = item.slug === "digicubes-sr12";
  const demoPath = item.demoPath.startsWith("http")
    ? item.demoPath
    : routes.demoDetail(lang, item.slug);
  const hasExternalDemo = item.demoPath.startsWith("http");
  const hasDedicatedDemo = item.demoPath !== item.caseStudyPath;

  const facts = [
    {
      label: lang === "id" ? "Kategori" : "Category",
      value: pick(item.categoryLabel, lang),
    },
    {
      label: lang === "id" ? "Cocok untuk" : "For",
      value: pick(item.niche, lang),
    },
  ];

  return (
    <section
      data-surface="obsidian"
      className="relative overflow-x-clip border-b border-mint-rim/15 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-80"
      />
      <AmbientHorizonLayer intensity={0.55} />

      <Container className="relative z-10 pb-12 pt-10 sm:pt-12 lg:pb-16">
        <div className="flex flex-wrap items-center gap-3">
          <ProjectStatus slug={item.slug} lang={lang} dark />
          {isClient && (
            <span className="inline-flex items-center gap-1.5 rounded border border-mint-glow/35 bg-mint-glow/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-mint-glow">
              <ShieldCheck className="h-3 w-3 text-mint-rim" aria-hidden />
              sr12inkubatorbisnis.com
            </span>
          )}
        </div>

        <h1
          className="mt-4 max-w-[20ch] font-onest text-display-lg font-bold tracking-[-0.035em] text-[#F6F7F8]"
          style={{ viewTransitionName: `portfolio-title-${item.slug}` }}
        >
          <KineticText as="span" immediate>
            {pick(item.title, lang)}
          </KineticText>
        </h1>

        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-[#CBD5DC] sm:text-xl">
          {pick(item.summary, lang)}
        </p>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-mint-rim/20 bg-mint-rim/15 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-petrol-deep/90 px-5 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A8B3]">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium leading-relaxed text-[#F6F7F8]">
                {fact.value}
              </dd>
            </div>
          ))}
          {hasDedicatedDemo ? (
            <div className="bg-obsidian/95 px-5 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A8B3]">
                Live demo
              </dt>
              <dd className="mt-1.5">
                {hasExternalDemo ? (
                  <a
                    href={demoPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="demo"
                    onClick={() =>
                      trackEvent("demo_open", {
                        slug: item.slug,
                        location: "case_study_hero",
                        deferred: false,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint-glow underline decoration-mint-rim/60 decoration-2 underline-offset-4 transition-colors hover:text-[#B8DDE4]"
                  >
                    {dict.common.cta.openDemo}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <Link
                    to={demoPath}
                    data-cursor="demo"
                    onClick={() =>
                      trackEvent("demo_open", {
                        slug: item.slug,
                        location: "case_study_hero",
                        deferred: false,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint-glow underline decoration-mint-rim/60 decoration-2 underline-offset-4 transition-colors hover:text-[#B8DDE4]"
                  >
                    {dict.common.cta.openDemo}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                )}
              </dd>
            </div>
          ) : (
            <div className="bg-petrol-deep/90 px-5 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A8B3]">
                Format
              </dt>
              <dd className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F6F7F8]">
                <Layers className="h-3.5 w-3.5 text-mint-rim" aria-hidden />
                {lang === "id" ? "Studi Kasus Lengkap" : "Full Case Study"}
              </dd>
            </div>
          )}
        </dl>

        <figure
          className="mt-10"
          style={{ viewTransitionName: `portfolio-cover-${item.slug}` }}
        >
          <InteractivePlate
            maxTilt={1.8}
            liftY={-2}
            cursor={hasDedicatedDemo ? "demo" : "view"}
            onHoverChange={setStageHovered}
            className="rounded-xl border border-mint-rim/20 bg-petrol-deep shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between border-b border-mint-rim/15 bg-obsidian/90 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint-rim/60" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A8B3]">
                {item.slug} · {pick(item.categoryLabel, lang)}
              </span>
              <span className="font-mono text-[10px] text-mint-glow">
                {hasDedicatedDemo ? "INTERACTIVE" : "CASE STUDY"}
              </span>
            </div>

            <ShaderSpotlightMedia
              src={item.thumbnail}
              alt={pick(item.title, lang)}
              isHovered={stageHovered}
              accentColor={isClient ? "#93C4CD" : "#7FB3BC"}
              className="aspect-[16/8]"
            />

            <figcaption className="relative z-20 border-t border-mint-rim/15 bg-obsidian/85 px-4 py-3 text-xs leading-relaxed text-[#CBD5DC]">
              {pick(item.niche, lang)}
            </figcaption>
          </InteractivePlate>
        </figure>

        {hasDedicatedDemo && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button
                href={demoPath}
                surface="dark"
                viewTransition={!hasExternalDemo}
                size="lg"
                data-cursor="demo"
                className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                onClick={() =>
                  trackEvent("demo_open", {
                    slug: item.slug,
                    location: "case_study_hero_button",
                    deferred: false,
                  })
                }
              >
                {dict.common.cta.openDemo}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
            </MagneticButton>
          </div>
        )}
      </Container>
    </section>
  );
}

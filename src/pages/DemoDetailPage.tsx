import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { DemoShell } from "@/components/demos/DemoShell";
import { AppVibeDemoBanner } from "@/components/demos/AppVibeDemoBanner";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getDemoBySlug } from "@/lib/demos";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl, getDemoMessage } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

function fillDemoCopy(
  template: string,
  vars: { niche?: string; brand?: string },
): string {
  return template
    .replace(/\{\{niche\}\}/g, vars.niche ?? "")
    .replace(/\{\{brand\}\}/g, vars.brand ?? "");
}

export function DemoDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getDemoBySlug(slug) : undefined;
  const portfolioMatch = slug ? getPortfolioBySlug(slug) : undefined;
  const { lang, dict } = useLang();
  const { common } = dict;
  const copy = dict.pages.demoDetail;

  const whatsappUrl = useMemo(
    () => (item ? buildWhatsAppUrl(getDemoMessage(lang, item.title[lang])) : ""),
    [item, lang],
  );

  useEffect(() => {
    if (item) {
      const titleId = `${item.title.id} — Demo AppVibe Studio`;
      const titleEn = `${item.title.en} — AppVibe Studio Demo`;
      applyPageMeta(
        {
          id: { title: titleId, description: item.summary.id },
          en: { title: titleEn, description: item.summary.en },
          paths: {
            id: routes.demoDetail("id", item.slug),
            en: routes.demoDetail("en", item.slug),
          },
        },
        lang,
      );
    }
  }, [item, lang]);

  if (!item) {
    return <NotFoundPage />;
  }

  const statusLabel =
    common.demoStatusDetail[item.status] ??
    common.demoStatusDetail["coming-soon"];

  const brandName = item.brandName[lang];
  const niche = item.niche[lang];
  const vars = { niche: niche.toLowerCase(), brand: brandName };

  const brand = {
    name: brandName,
    tagline: item.tagline[lang],
    brandColor: item.brandColor,
    accentColor: item.accentColor,
  };

  return (
    <DemoShell brand={brand} whatsappUrl={whatsappUrl} slug={item.slug}>
      <section
        id="top"
        data-surface="obsidian"
        className="relative overflow-x-clip text-[#F6F7F8]"
        style={{
          backgroundColor: item.brandColor,
          viewTransitionName: `demo-cover-${item.slug}`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-obsidian/75 via-obsidian/55 to-obsidian/70"
        />
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 opacity-65"
        />
        <Container className="relative z-10 py-14 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#D5DFE6]">
                {brandName} · {item.categoryLabel[lang]} · {statusLabel}
              </p>
              <h1
                className="mt-4 font-onest text-display-lg font-bold tracking-tight text-[#F6F7F8]"
                style={{ viewTransitionName: `demo-title-${item.slug}` }}
              >
                <KineticText as="span" immediate>
                  {item.title[lang]}
                </KineticText>
              </h1>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#E6EDF2] sm:text-lg">
                {item.summary[lang]}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton>
                  <Button
                    href={whatsappUrl}
                    surface="light"
                    size="lg"
                    className="bg-[#F6F7F8] text-av-ink hover:bg-white"
                    onClick={() =>
                      trackEvent("cta_whatsapp_click", {
                        location: "demo_detail_hero",
                        slug: item.slug,
                      })
                    }
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden />
                    {item.ctaLabel[lang]}
                  </Button>
                </MagneticButton>
                <Button
                  href={routes.portfolioDetail(lang, item.relatedCaseStudySlug)}
                  variant="secondary"
                  surface="dark"
                  size="lg"
                  className="border-white/40 bg-obsidian/45 text-[#F6F7F8] hover:border-white hover:bg-obsidian/70"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  {copy.viewCaseStudy}
                </Button>
                {item.status === "live" && (
                  <Button
                    href={routes.demoDetail(lang, item.slug)}
                    variant="secondary"
                    surface="dark"
                    size="lg"
                    className="border-white/40 bg-obsidian/45 text-[#F6F7F8] hover:border-white hover:bg-obsidian/70"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden />
                    {copy.openFullDemo}
                  </Button>
                )}
              </div>
            </div>

            {portfolioMatch?.thumbnail && (
              <div className="lg:col-span-5">
                <ParallaxFrame
                  intensity={5}
                  scale={1.06}
                  className="aspect-[16/10] rounded-xl border border-white/20 bg-obsidian/40 shadow-2xl"
                >
                  <img
                    src={portfolioMatch.thumbnail}
                    alt={item.title[lang]}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </ParallaxFrame>
              </div>
            )}
          </div>
        </Container>
      </section>

      <AppVibeDemoBanner variant="section" slug={item.relatedCaseStudySlug} />

      <section className="border-t border-av-border bg-av-surface">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2">
              <p className="av-eyebrow text-teal-ink">
                {copy.aboutEyebrow}
              </p>
              <h2 className="mt-3 font-onest text-2xl font-bold tracking-tight text-av-ink sm:text-3xl">
                {fillDemoCopy(copy.aboutTitle, vars)}
              </h2>
              <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-av-text">
                {item.summary[lang]}{" "}
                {fillDemoCopy(copy.aboutBodyAfterSummary, vars)}
              </p>
              {item.status === "live" ? (
                <div className="mt-6 rounded-xl border border-petrol/20 bg-editorial-paper p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-ink">
                    {copy.liveEyebrow}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-av-text">
                    {copy.liveBody}
                  </p>
                  <Button
                    href={routes.demoDetail(lang, item.slug)}
                    surface="light"
                    size="md"
                    className="mt-4"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden />
                    {copy.openFullDemo}
                  </Button>
                </div>
              ) : (
                <p className="mt-4 text-base leading-relaxed text-av-secondary">
                  {copy.comingSoonBody}
                </p>
              )}
            </div>
            <aside className="h-fit rounded-xl border border-av-border bg-editorial-paper/60 p-6 lg:sticky lg:top-24">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-av-secondary">
                {copy.asideNowEyebrow}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-av-secondary">
                <li className="flex items-start gap-2">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
                    aria-hidden
                  />
                  <span>{fillDemoCopy(copy.asideNowVisual, vars)}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
                    aria-hidden
                  />
                  <span>{copy.asideNowCaseStudy}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
                    aria-hidden
                  />
                  <span>{copy.asideNowCta}</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-col gap-2 border-t border-av-border pt-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-av-secondary">
                  {copy.asideSoonEyebrow}
                </p>
                <p className="text-sm text-av-secondary">
                  {copy.asideSoonBody}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section
        data-surface="obsidian"
        className="border-t border-mint-rim/20 bg-obsidian text-[#F6F7F8]"
      >
        <Container className="py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
              {copy.finalEyebrow}
            </p>
            <h2 className="mt-3 font-onest text-display-md font-bold tracking-tight text-[#F6F7F8]">
              {fillDemoCopy(copy.finalTitle, vars)}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#CBD5DC]">
              {copy.finalBody}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Button
                href={routes.portfolioDetail(lang, item.relatedCaseStudySlug)}
                surface="dark"
                size="lg"
                className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
                {copy.openCaseStudy}
              </Button>
              <Button
                href={whatsappUrl}
                variant="secondary"
                surface="dark"
                size="lg"
                className="border border-mint-rim/30 bg-petrol-deep text-[#F6F7F8] hover:border-mint-glow/60 hover:bg-petrol"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "demo_detail_final_cta",
                    slug: item.slug,
                  })
                }
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {copy.consultWhatsapp}
              </Button>
            </div>
            <Link
              to={routes.demo(lang)}
              className="mt-8 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#CBD5DC] transition-colors hover:text-mint-glow"
            >
              <ArrowRight className="h-4 w-4 rotate-180" aria-hidden />
              {copy.backToDemos}
            </Link>
          </div>
        </Container>
      </section>
    </DemoShell>
  );
}

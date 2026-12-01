import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import type { PortfolioItem } from "@/types/portfolio";
import { portfolioItems } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { AmbientHorizonLayer } from "@/components/portfolio/ShaderSpotlightMedia";
import { routes } from "@/lib/routes";
import { buildWhatsAppUrl, getPortfolioMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

type CaseStudyCTAProps = {
  item: PortfolioItem;
};

export function CaseStudyCTA({ item }: CaseStudyCTAProps) {
  const { lang, dict } = useLang();
  const whatsappUrl = buildWhatsAppUrl(
    getPortfolioMessage(lang, pick(item.title, lang)),
  );
  const currentIndex = portfolioItems.findIndex((p) => p.slug === item.slug);
  const next =
    currentIndex >= 0
      ? portfolioItems[(currentIndex + 1) % portfolioItems.length]
      : undefined;

  return (
    <section
      data-surface="obsidian"
      className="relative overflow-x-clip border-t border-mint-rim/20 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-80"
      />
      <AmbientHorizonLayer intensity={0.55} />

      <Container className="relative z-10 py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
            {lang === "id" ? "Studi kasus" : "Case study"} ·{" "}
            {pick(item.categoryLabel, lang)}
          </p>
          <KineticText
            as="h2"
            className="mt-3 max-w-[24ch] font-onest text-display-md font-bold tracking-tight text-[#F6F7F8]"
          >
            {lang === "id"
              ? "Ingin sistem seperti ini untuk bisnis Anda?"
              : "Want a system like this for your business?"}
          </KineticText>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#CBD5DC]">
            {lang === "id"
              ? "Ceritakan kebutuhan bisnis Anda — kami bantu rekomendasikan struktur dan fitur yang paling cocok untuk tahap bisnis Anda saat ini."
              : "Tell us about your business — we'll recommend the structure and features that fit where you stand today."}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <MagneticButton>
              <Button
                href={whatsappUrl}
                surface="dark"
                size="lg"
                data-cursor="cta"
                className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "case_study_cta",
                    portfolio: item.slug,
                  })
                }
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {dict.common.cta.consultShort}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </MagneticButton>
            {item.demoPath !== item.caseStudyPath &&
              (item.demoPath.startsWith("http") ? (
                <a
                  href={item.demoPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="demo"
                  onClick={() =>
                    trackEvent("demo_open", {
                      location: "case_study_cta",
                      slug: item.slug,
                      deferred: false,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-mint-glow/50 pb-0.5 text-[15px] font-medium text-mint-glow transition-colors hover:border-[#B8DDE4] hover:text-[#B8DDE4]"
                >
                  {dict.common.cta.openDemo}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              ) : (
                <Link
                  to={routes.demoDetail(lang, item.slug)}
                  data-cursor="demo"
                  onClick={() =>
                    trackEvent("demo_open", {
                      location: "case_study_cta",
                      slug: item.slug,
                      deferred: false,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-mint-glow/50 pb-0.5 text-[15px] font-medium text-mint-glow transition-colors hover:border-[#B8DDE4] hover:text-[#B8DDE4]"
                >
                  {dict.common.cta.openDemo}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-mint-rim/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to={routes.portfolio(lang)}
              data-cursor="view"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#CBD5DC] transition-colors hover:text-mint-glow"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {lang === "id" ? "Kembali ke Karya" : "Back to Work"}
            </Link>
            {next && (
              <Link
                to={routes.portfolioDetail(lang, next.slug)}
                data-cursor="view"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F6F7F8] transition-colors hover:text-mint-glow"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-mint-rim">
                  {lang === "id" ? "Berikutnya" : "Next"}
                </span>
                {pick(next.title, lang).slice(0, 42)}…
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

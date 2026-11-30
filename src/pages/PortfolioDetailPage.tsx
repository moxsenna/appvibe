import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { CaseStudyLayout } from "@/components/portfolio/CaseStudyLayout";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CaseStudyHero } from "@/components/portfolio/CaseStudyHero";
import { CaseStudyProblemSolution } from "@/components/portfolio/CaseStudyProblemSolution";
import { FeatureGrid } from "@/components/portfolio/FeatureGrid";
import { UserFlow } from "@/components/portfolio/UserFlow";
import { ScreensPreview } from "@/components/portfolio/ScreensPreview";
import { BusinessValueSection } from "@/components/portfolio/BusinessValueSection";
import { CaseStudyCTA } from "@/components/portfolio/CaseStudyCTA";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { applyPageMeta } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function PortfolioDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? getPortfolioBySlug(slug) : undefined;
  const { lang, dict } = useLang();

  useEffect(() => {
    if (item) {
      applyPageMeta(
        {
          id: { title: item.title.id, description: item.summary.id },
          en: { title: item.title.en, description: item.summary.en },
          paths: {
            id: routes.portfolioDetail("id", item.slug),
            en: routes.portfolioDetail("en", item.slug),
          },
        },
        lang,
      );
      trackEvent("portfolio_view", { slug: item.slug, type: "case_study_page" });
    }
  }, [item, lang]);

  if (!item) {
    return <NotFoundPage />;
  }

  return (
    <CaseStudyLayout>
      <div
        data-surface="obsidian"
        className="bg-obsidian text-[#F1F9F7] [&_a]:text-[#A8C9C3] [&_a:hover]:text-mint-glow [&_span[aria-current='page']]:text-[#F1F9F7] [&_span[aria-hidden]]:text-mint-glow/40"
      >
        <Container className="pt-6 sm:pt-8">
          <Breadcrumbs
            items={[
              { label: dict.common.nav.portfolio, to: routes.portfolio(lang) },
              { label: pick(item.title, lang) },
            ]}
          />
        </Container>
      </div>
      <CaseStudyHero item={item} />
      <CaseStudyProblemSolution item={item} />
      <FeatureGrid item={item} />
      <UserFlow item={item} />
      <ScreensPreview item={item} />
      <BusinessValueSection item={item} />
      <CaseStudyCTA item={item} />
    </CaseStudyLayout>
  );
}

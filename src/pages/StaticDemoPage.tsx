import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Compass, X } from "lucide-react";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { getPortfolioBySlug } from "@/lib/portfolio";
import { applyPageMeta } from "@/lib/seo";
import { routes } from "@/lib/routes";
import { useLang } from "@/i18n/use-lang";

const FILENAMES: Record<string, string> = {
  "natura-skin-clinic": "01-natura-skin-clinic.html",
  "nusa-grove-residences": "02-nusa-grove-residences.html",
  "kelaspintar-ai": "03-kelaspintar-ai.html",
  "leadloop-crm": "04-leadloop-crm.html",
  "banyu-villa": "05-banyu-villa.html",
  "ruangtumbuh-interior": "06-ruangtumbuh-interior.html",
  "lunaria-wedding": "07-lunaria-wedding.html",
  "satria-print": "08-satria-print.html",
  "kopi-pagi": "09-kopi-pagi.html",
  "mitra-legal": "10-mitra-legal.html",
  littlestar: "11-littlestar.html",
  lakoku: "12-lakoku.html",
  "promotor-class": "13-promotor-class.html",
  "zorro-rental": "14-zorro-rental.html",
  "fwk-leather": "15-fwk-leather.html",
  "digicubes-sr12": "digicubes-sr12.html",
  "motor-city-auto-repair": "motor-city-auto-repair/index.html",
  "als-auto-repair": "als-auto-repair/index.html",
  "worth-automotive-exhaust": "worth-automotive-exhaust/index.html",
  "teds-garage": "teds-garage/index.html",
  "ecs-auto-repair": "ecs-auto-repair/index.html",
  "jn-auto-service": "jn-auto-service/index.html",
  "garage360-mechanics": "garage360-mechanics/index.html",
  "castanedas-auto-repair": "castanedas-auto-repair/index.html",
  "rs-automotive-works": "rs-automotive-works/index.html",
  "paradise-hvac": "paradise-hvac/index.html",
  "olveras-auto-repair": "olveras-auto-repair/index.html",
  "keith-hvac": "keith-hvac/index.html",
  "rockys-automotive": "rockys-automotive/index.html",
  "ac-assistance": "ac-assistance/index.html",
  "keans-auto-repair": "keans-auto-repair/index.html",
  "electrician-on-call": "electrician-on-call/index.html",
  "texas-mobile-mechanics": "texas-mobile-mechanics/index.html",
  "auto-1-repair-center": "auto-1-repair-center/index.html",
  "temp-pro-mechanical": "temp-pro-mechanical/index.html",
  "douglas-electrical-services": "douglas-electrical-services/index.html",
  "beattie-automotive": "beattie-automotive/index.html",
  "fort-worth-mechanical-group": "fort-worth-mechanical-group/index.html",
  "specialty-z": "specialty-z/index.html",
  "river-oaks-car-care": "river-oaks-car-care/index.html",
  "affordable-heating-air-simi": "affordable-heating-air-simi/index.html",
  "thompsons-cooling-heating": "thompsons-cooling-heating/index.html",
  "appliance-air-care-experts": "appliance-air-care-experts/index.html",
  "all-aire-heating-cooling": "all-aire-heating-cooling/index.html",
  "harlen-johnson-hvac": "harlen-johnson-hvac/index.html",
  "mba-mechanical-hvac-solar": "mba-mechanical-hvac-solar/index.html",
  "all-weather-air-dfw": "all-weather-air-dfw/index.html",
  "gravity-electric": "gravity-electric/index.html",
  "lone-wolf-electric": "lone-wolf-electric/index.html",
};

export function StaticDemoPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLang();
  const [pillCollapsed, setPillCollapsed] = useState(false);

  const item = slug ? getPortfolioBySlug(slug) : undefined;
  const htmlFile = slug ? FILENAMES[slug] : undefined;

  useEffect(() => {
    if (item) {
      applyPageMeta(
        {
          id: { title: item.title.id, description: item.summary.id },
          en: { title: item.title.en, description: item.summary.en },
          paths: {
            id: `/demo/${item.slug}`,
            en: `/en/demos/${item.slug}`,
          },
        },
        lang,
      );
    }
  }, [item, lang]);

  if (!htmlFile) {
    return <NotFoundPage />;
  }

  const labels =
    lang === "id"
      ? {
          back: "Portfolio",
          caseStudy: "Studi Kasus",
          collapse: "Tutup panel navigasi",
          expand: "Tampilkan navigasi AppVibe",
        }
      : {
          back: "Portfolio",
          caseStudy: "Case Study",
          collapse: "Hide navigation pill",
          expand: "Show AppVibe navigation",
        };

  return (
    <div className="fixed inset-0 z-[60] bg-white">
      <iframe
        src={
          htmlFile.endsWith("/index.html") || lang !== "en"
            ? `/demo-pages/${htmlFile}`
            : `/demo-pages/en/${htmlFile}`
        }
        className="h-full w-full border-0"
        title={item?.title[lang] ?? slug}
      />

      <div data-appvibe-pill="" className="appvibe-return-pill fixed bottom-4 left-4 z-50">
        {pillCollapsed ? (
          <button
            type="button"
            onClick={() => setPillCollapsed(false)}
            aria-label={labels.expand}
            title={labels.expand}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-av-dark-border bg-av-ink/90 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-105"
          >
            <Compass className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <div
            role="navigation"
            aria-label={labels.expand}
            className="inline-flex items-center gap-1 rounded-full border border-av-dark-border bg-av-ink/90 p-1 text-xs font-medium text-white shadow-lg backdrop-blur-md"
          >
            <Link
              to={routes.portfolio(lang)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-av-dark-body transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              {labels.back}
            </Link>
            {item && (
              <>
                <span className="h-3.5 w-px bg-av-dark-border" aria-hidden />
                <Link
                  to={routes.portfolioDetail(lang, item.slug)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1 text-av-dark-body transition-colors hover:bg-white/10 hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  {labels.caseStudy}
                </Link>
              </>
            )}
            <button
              type="button"
              onClick={() => setPillCollapsed(true)}
              aria-label={labels.collapse}
              title={labels.collapse}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-av-dark-muted transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

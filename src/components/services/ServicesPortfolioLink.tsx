import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { KineticText } from "@/components/motion/KineticText";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import { ProjectStatus } from "@/components/home/work-ui";

export function ServicesPortfolioLink() {
  const { lang } = useLang();
  const featuredSlugs = [
    "digicubes-sr12",
    "suryabeku-erp",
    "nusantara-roastery-erp",
  ];
  const featured = featuredSlugs
    .map((s) => portfolioItems.find((p) => p.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const itemsToShow =
    featured.length >= 3 ? featured : portfolioItems.slice(0, 3);

  return (
    <section className="border-t border-av-border bg-av-surface">
      <Container className="py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="av-eyebrow text-teal-ink">
            {lang === "id" ? "Karya terkait" : "Related work"}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {lang === "id"
              ? "Contoh hasil yang bisa Anda buka langsung"
              : "Example outcomes you can open right now"}
          </KineticText>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-av-text">
            {lang === "id"
              ? "Baca studi kasus untuk memahami logika di balik setiap proyek — atau buka demonya dan klik sendiri."
              : "Read the case study for the reasoning behind each project — or open the demo and click through it yourself."}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {itemsToShow.map((item) => {
            const casePath = routes.portfolioDetail(lang, item.slug);
            const demoPath = item.demoPath.startsWith("http")
              ? item.demoPath
              : routes.demoDetail(lang, item.slug);
            const isErp =
              item.slug === "nusantara-roastery-erp" ||
              item.slug === "suryabeku-erp";
            return (
              <InteractivePlate
                key={item.id}
                as="article"
                accent={isErp ? "amber" : "mint"}
                className="flex flex-col rounded-xl border border-av-border bg-av-canvas shadow-card"
              >
                <Link
                  to={casePath}
                  data-cursor="view"
                  className="block overflow-hidden border-b border-av-border-soft bg-obsidian"
                >
                  <img
                    src={item.thumbnail}
                    alt={pick(item.title, lang)}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 ease-out group-hover/plate:scale-[1.04]"
                  />
                </Link>
                <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
                  <ProjectStatus slug={item.slug} lang={lang} />
                  <h3 className="mt-2 font-onest text-lg font-bold tracking-tight text-av-ink">
                    {pick(item.title, lang)}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-av-secondary">
                    {pick(item.summary, lang)}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-av-border-soft pt-4 text-sm font-semibold">
                    <Link
                      to={demoPath}
                      data-cursor="demo"
                      onClick={() =>
                        trackEvent("demo_open", {
                          slug: item.slug,
                          location: "services_portfolio_link",
                        })
                      }
                      className="inline-flex min-h-[38px] items-center gap-1 text-petrol transition-colors hover:text-teal-ink"
                    >
                      {lang === "id" ? "Buka Demo" : "Open Demo"}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link
                      to={casePath}
                      data-cursor="view"
                      onClick={() =>
                        trackEvent("portfolio_view", {
                          slug: item.slug,
                          location: "services_portfolio_link",
                        })
                      }
                      className="inline-flex min-h-[38px] items-center gap-1 text-av-ink transition-colors hover:text-teal-ink"
                    >
                      {lang === "id" ? "Studi Kasus" : "Case study"}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </InteractivePlate>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            to={routes.portfolio(lang)}
            data-cursor="view"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-petrol transition-colors hover:text-teal-ink"
          >
            {lang === "id"
              ? `Semua ${portfolioItems.length} Karya & Konsep`
              : `All ${portfolioItems.length} projects & concepts`}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}

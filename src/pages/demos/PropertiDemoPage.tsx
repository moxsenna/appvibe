import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { brand } from "@/data/demos/properti/brand";
import {
  listings,
  listingMatchesLocationFilter,
  listingMatchesPriceFilter,
} from "@/data/demos/properti/listings";
import { whatsappPrefill } from "@/data/demos/properti/whatsapp";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Container } from "@/components/ui/Container";
import { PropertiHero } from "@/components/demos/properti/PropertiHero";
import { PropertiWhyUs } from "@/components/demos/properti/PropertiWhyUs";
import {
  PropertiListingsGrid,
  type LocationFilter,
  type PriceFilter,
  type StatusFilter,
  type TypeFilter,
} from "@/components/demos/properti/PropertiListingsGrid";
import {
  PropertiCompareView,
  PropertiKprView,
  PropertiLegalitySection,
} from "@/components/demos/properti/PropertiCompareAndKpr";
import { PropertiProcess } from "@/components/demos/properti/PropertiProcess";
import { PropertiTestimonials } from "@/components/demos/properti/PropertiTestimonials";
import { PropertiFAQ } from "@/components/demos/properti/PropertiFAQ";
import { PropertiInquiryForm } from "@/components/demos/properti/PropertiInquiryForm";
import { PropertiContactCTA } from "@/components/demos/properti/PropertiContactCTA";
import {
  sansBodyStyle,
  serifHeadingStyle,
} from "@/components/demos/properti/theme";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

type PropertiView = "home" | "catalog" | "compare" | "kpr" | "legal";

export function PropertiDemoPage() {
  const { lang } = useLang();
  const [activeView, setActiveView] = useState<PropertiView>("home");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [compareIds, setCompareIds] = useState<string[]>([
    "arunika-residence",
    "ruko-nusa-avenue",
  ]);
  const [kprListingId, setKprListingId] = useState<string | undefined>(undefined);
  const [surveyUnitId, setSurveyUnitId] = useState<string | undefined>(undefined);

  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [locationFilter, setLocationFilter] = useState<LocationFilter>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappPrefill[lang]),
    [lang],
  );

  const matchingCount = useMemo(() => {
    return listings.filter((l) => {
      if (typeFilter !== "all" && l.typeKey !== typeFilter) return false;
      if (
        locationFilter !== "all" &&
        !listingMatchesLocationFilter(l, locationFilter, lang)
      ) {
        return false;
      }
      if (priceFilter !== "all" && !listingMatchesPriceFilter(l, priceFilter)) {
        return false;
      }
      return true;
    }).length;
  }, [typeFilter, locationFilter, priceFilter, lang]);

  useEffect(() => {
    const brandName = brand.name[lang];
    const titleId = `${brandName} — ${brand.tagline.id}`;
    const titleEn = `${brand.name.en} — ${brand.tagline.en}`;
    applyPageMeta(
      {
        id: { title: titleId, description: brand.oneLiner.id },
        en: { title: titleEn, description: brand.oneLiner.en },
        paths: {
          id: routes.demoDetail("id", "properti"),
          en: routes.demoDetail("en", "properti"),
        },
      },
      lang,
    );
    trackEvent("demo_open", {
      slug: "properti",
      location: "demo_full_page",
      status: "live",
    });
  }, [lang]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileNavOpen]);

  const navItems: Array<{ id: PropertiView; label: string }> =
    lang === "id"
      ? [
          { id: "home", label: "Beranda" },
          { id: "catalog", label: "Katalog Properti" },
          { id: "compare", label: `Bandingkan Unit (${compareIds.length})` },
          { id: "kpr", label: "Simulasi KPR" },
          { id: "legal", label: "Lokasi & Legalitas" },
        ]
      : [
          { id: "home", label: "Home" },
          { id: "catalog", label: "Property Catalog" },
          { id: "compare", label: `Compare Units (${compareIds.length})` },
          { id: "kpr", label: "Mortgage Calc" },
          { id: "legal", label: "Location & Legal" },
        ];

  const selectView = (view: PropertiView) => {
    setActiveView(view);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const resetCatalogFilters = () => {
    setTypeFilter("all");
    setLocationFilter("all");
    setPriceFilter("all");
    setStatusFilter("all");
    setSearchQuery("");
  };

  const jumpToCatalog = () => {
    const el = document.getElementById("listing");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      selectView("catalog");
    }
  };

  const handleScheduleVisit = (listingId?: string) => {
    if (listingId) setSurveyUnitId(listingId);
    if (activeView === "home" || activeView === "legal") {
      const formEl = document.getElementById("survei");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    setActiveView("legal");
    setMobileNavOpen(false);
    window.setTimeout(() => {
      const formEl = document.getElementById("survei");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 60);
  };

  const year = new Date().getFullYear();

  return (
    <div
      style={sansBodyStyle}
      className="min-h-screen bg-[#F5F2EC] text-[#1C1917] selection:bg-[#7C2D12]/15 selection:text-[#1C1917]"
    >
      <header className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-[#F5F2EC]/95 backdrop-blur-md">
        <Container
          as="div"
          className="flex h-[70px] items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => selectView("home")}
            className="flex min-w-0 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C2D12] focus-visible:ring-offset-2"
            aria-label={brand.name[lang]}
          >
            <span className="text-base font-bold tracking-[0.18em] text-[#1C1917] sm:text-lg">
              {brand.wordmark[lang]}
            </span>
            <span className="hidden text-[11px] font-medium text-[#57534E] sm:block">
              Properti & Karya
            </span>
          </button>

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label={
              lang === "id"
                ? `Navigasi ${brand.name.id}`
                : `${brand.name.en} navigation`
            }
          >
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectView(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative min-h-[44px] whitespace-nowrap border-b-2 px-0.5 py-2 text-[13px] font-semibold transition-colors",
                    isActive
                      ? "border-[#7C2D12] text-[#1C1917]"
                      : "border-transparent text-[#57534E] hover:text-[#1C1917]",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageToggle variant="onLight" />
            <button
              type="button"
              onClick={() => handleScheduleVisit()}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap bg-[#1C1917] px-4 py-2 text-xs font-semibold text-[#F5F2EC] transition-colors hover:bg-[#7C2D12]"
            >
              {brand.mainCta[lang]}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle variant="onLight" />
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="properti-mobile-nav"
              aria-label={
                mobileNavOpen
                  ? lang === "id"
                    ? "Tutup menu"
                    : "Close menu"
                  : lang === "id"
                    ? "Buka menu"
                    : "Open menu"
              }
              className="flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#E5E0D5] bg-white text-[#1C1917] transition-colors hover:bg-[#FAF8F4]"
            >
              {mobileNavOpen ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </Container>

        {mobileNavOpen && (
          <nav
            id="properti-mobile-nav"
            className="border-t border-[#E5E0D5] bg-white lg:hidden"
            aria-label={
              lang === "id"
                ? `Navigasi mobile ${brand.name.id}`
                : `${brand.name.en} mobile navigation`
            }
          >
            <Container as="div" className="py-4">
              <ul className="divide-y divide-[#E5E0D5]">
                {navItems.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectView(item.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-[44px] w-full items-center justify-between py-3 text-left text-sm font-semibold transition-colors",
                          isActive ? "text-[#7C2D12]" : "text-[#1C1917]",
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 bg-[#7C2D12]" aria-hidden />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleScheduleVisit()}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#1C1917] px-5 py-3 text-sm font-semibold text-[#F5F2EC] transition-colors hover:bg-[#7C2D12]"
                >
                  {brand.mainCta[lang]}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </Container>
          </nav>
        )}
      </header>

      <main>
        {activeView === "home" && (
          <>
            <PropertiHero
              typeFilter={typeFilter}
              locationFilter={locationFilter}
              priceFilter={priceFilter}
              matchingCount={matchingCount}
              onTypeChange={setTypeFilter}
              onLocationChange={setLocationFilter}
              onPriceChange={setPriceFilter}
              onJumpToCatalog={jumpToCatalog}
              onNavigate={(view) => selectView(view as PropertiView)}
            />
            <PropertiListingsGrid
              typeFilter={typeFilter}
              locationFilter={locationFilter}
              priceFilter={priceFilter}
              statusFilter={statusFilter}
              searchQuery={searchQuery}
              onTypeChange={setTypeFilter}
              onLocationChange={setLocationFilter}
              onPriceChange={setPriceFilter}
              onStatusChange={setStatusFilter}
              onSearchChange={setSearchQuery}
              onResetFilters={resetCatalogFilters}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
              onOpenCompare={() => selectView("compare")}
              onScheduleVisit={handleScheduleVisit}
            />
            <PropertiWhyUs />
            <PropertiKprView
              initialListingId={kprListingId}
              onScheduleSurvey={() => handleScheduleVisit()}
            />
            <PropertiTestimonials />
            <PropertiInquiryForm preselectedUnit={surveyUnitId} />
          </>
        )}

        {activeView === "catalog" && (
          <PropertiListingsGrid
            typeFilter={typeFilter}
            locationFilter={locationFilter}
            priceFilter={priceFilter}
            statusFilter={statusFilter}
            searchQuery={searchQuery}
            onTypeChange={setTypeFilter}
            onLocationChange={setLocationFilter}
            onPriceChange={setPriceFilter}
            onStatusChange={setStatusFilter}
            onSearchChange={setSearchQuery}
            onResetFilters={resetCatalogFilters}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onOpenCompare={() => selectView("compare")}
            onScheduleVisit={handleScheduleVisit}
          />
        )}

        {activeView === "compare" && (
          <PropertiCompareView
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onGoToKpr={(id) => {
              setKprListingId(id);
              selectView("kpr");
            }}
            onGoToSurvey={() => handleScheduleVisit()}
          />
        )}

        {activeView === "kpr" && (
          <>
            <PropertiKprView
              initialListingId={kprListingId}
              onScheduleSurvey={() => handleScheduleVisit()}
            />
            <PropertiProcess />
          </>
        )}

        {activeView === "legal" && (
          <>
            <PropertiLegalitySection />
            <PropertiContactCTA />
            <PropertiInquiryForm preselectedUnit={surveyUnitId} />
            <PropertiFAQ />
          </>
        )}
      </main>

      <footer className="border-t border-[#292524] bg-[#1C1917] pb-24 pt-14 text-[#F5F2EC] md:pb-14">
        <Container as="div">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-lg font-bold tracking-[0.18em] text-white">
                {brand.wordmark[lang]}
              </p>
              <p
                style={serifHeadingStyle}
                className="mt-2 text-2xl font-normal text-[#F5F2EC]"
              >
                {brand.name[lang]}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D6D3CD]">
                {brand.tagline[lang]}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#D6D3CD]">
                {lang === "id" ? "Navigasi" : "Navigation"}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-y-2 text-sm sm:grid-cols-2 sm:gap-x-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectView(item.id)}
                      className="text-left text-[#F5F2EC] transition-colors hover:text-[#D6D3CD]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#D6D3CD]">
                {lang === "id" ? "Marketing Gallery" : "Marketing Gallery"}
              </p>
              <div className="mt-3 space-y-1.5 text-sm text-[#F5F2EC]">
                <p>{brand.address[lang]}</p>
                <p className="text-[#D6D3CD]">
                  {lang === "id"
                    ? "Senin–Sabtu 09.00–17.00"
                    : "Mon–Sat 09:00–17:00"}
                </p>
                <p className="tabular-nums">{brand.phone[lang]}</p>
                <p className="text-[#D6D3CD]">{brand.email[lang]}</p>
                <p className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[#D6D3CD] pb-0.5 text-xs font-semibold text-white hover:border-white"
                  >
                    WhatsApp GrahaNusa →
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#44403C] pt-6 text-xs text-[#D6D3CD] sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl leading-relaxed">{brand.disclaimer[lang]}</p>
            <p className="shrink-0">
              © {year} {brand.name[lang]}.
            </p>
          </div>
        </Container>
      </footer>

      <PortfolioReturnPill slug="properti" />
    </div>
  );
}

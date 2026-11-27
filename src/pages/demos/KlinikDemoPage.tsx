import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { pick } from "@/i18n/localized";
import { klinik } from "@/data/demos/klinik";
import type { ClinicService } from "@/data/demos/clinic";
import {
  CLINIC_BRANCHES,
  type ClinicCategoryKey,
} from "@/data/demos/klinik/extended";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import {
  BotanicalMark,
  SANS_STYLE,
  SERIF_STYLE,
  type KlinikView,
} from "@/components/demos/klinik/klinikTheme";
import { KlinikHero } from "@/components/demos/klinik/KlinikHero";
import { KlinikTrustSnapshot } from "@/components/demos/klinik/KlinikTrustSnapshot";
import { KlinikServices } from "@/components/demos/klinik/KlinikServices";
import { KlinikServiceDetailModal } from "@/components/demos/klinik/KlinikServiceDetailModal";
import { KlinikExperts } from "@/components/demos/klinik/KlinikExperts";
import { KlinikSchedule } from "@/components/demos/klinik/KlinikSchedule";
import { KlinikBookingSteps } from "@/components/demos/klinik/KlinikBookingSteps";
import { KlinikFAQ } from "@/components/demos/klinik/KlinikFAQ";
import { KlinikTestimonials } from "@/components/demos/klinik/KlinikTestimonials";
import { KlinikContact } from "@/components/demos/klinik/KlinikContact";
import { KlinikDisclaimer } from "@/components/demos/klinik/KlinikDisclaimer";
import {
  KlinikArticlesView,
  KlinikBookingFlowView,
  KlinikTreatmentCatalogView,
} from "@/components/demos/klinik/KlinikCatalogAndBooking";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

export function KlinikDemoPage() {
  const [activeView, setActiveView] = useState<KlinikView>("home");
  const [catalogCategory, setCatalogCategory] = useState<
    "all" | ClinicCategoryKey
  >("all");
  const [activeService, setActiveService] = useState<ClinicService | null>(
    null,
  );
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    string | undefined
  >(undefined);
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<
    string | undefined
  >(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { lang } = useLang();
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(pick(klinik.whatsappPrefill, lang)),
    [lang],
  );

  useEffect(() => {
    const titleId = `${pick(klinik.name, "id")} — ${pick(klinik.tagline, "id")}`;
    const titleEn = `${pick(klinik.name, "en")} — ${pick(klinik.tagline, "en")}`;
    applyPageMeta(
      {
        id: {
          title: titleId,
          description: pick(klinik.tagline, "id"),
        },
        en: {
          title: titleEn,
          description: pick(klinik.tagline, "en"),
        },
        paths: {
          id: routes.demoDetail("id", "klinik"),
          en: routes.demoDetail("en", "klinik"),
        },
      },
      lang,
    );
    trackEvent("demo_open", {
      slug: "klinik",
      location: "demo_full_page",
      status: "live",
    });
  }, [lang]);

  const navItems: { id: KlinikView; label: string }[] =
    lang === "id"
      ? [
          { id: "home", label: "Beranda" },
          { id: "treatments", label: "Treatment & Tarif" },
          { id: "doctors", label: "Tim Dokter" },
          { id: "branches", label: "Jadwal" },
          { id: "articles", label: "Artikel" },
        ]
      : [
          { id: "home", label: "Home" },
          { id: "treatments", label: "Treatments & Fees" },
          { id: "doctors", label: "Doctors" },
          { id: "branches", label: "Schedule" },
          { id: "articles", label: "Articles" },
        ];

  const navigateTo = (view: KlinikView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPillar = (category: ClinicCategoryKey) => {
    setCatalogCategory(category);
    navigateTo("treatments");
  };

  const handleBookService = (serviceId: string) => {
    setPreselectedDoctorId(undefined);
    setPreselectedServiceId(serviceId);
    navigateTo("booking");
  };

  const handleBookDoctor = (doctorId: string) => {
    setPreselectedDoctorId(doctorId);
    navigateTo("booking");
  };

  return (
    <div
      style={SANS_STYLE}
      className="flex min-h-screen flex-col bg-[#FBF8F3] text-[#1F2421] selection:bg-[#9B2C3B] selection:text-white"
    >
      {/* Bespoke Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#E4DDD2] bg-[#FBF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[82rem] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8E1DA] bg-[#E6EFE9] text-[#1F2421]">
              <BotanicalMark className="h-5 w-5" />
            </span>
            <span
              style={SERIF_STYLE}
              className="text-2xl font-semibold tracking-tight text-[#1F2421]"
            >
              NaturaCare
            </span>
          </button>

          <nav
            aria-label={lang === "id" ? "Navigasi klinik" : "Clinic navigation"}
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === "treatments") setCatalogCategory("all");
                    navigateTo(item.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B]",
                    active
                      ? "text-[#9B2C3B] underline decoration-[#9B2C3B] decoration-2 underline-offset-8"
                      : "text-[#465049] hover:text-[#1F2421]",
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
              onClick={() => navigateTo("booking")}
              className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#9B2C3B] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#822330] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
            >
              {lang === "id" ? "Booking Janji" : "Book Appointment"}
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle variant="onLight" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen
                  ? lang === "id"
                    ? "Tutup menu"
                    : "Close menu"
                  : lang === "id"
                    ? "Buka menu"
                    : "Open menu"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5CCC0] bg-white text-[#1F2421]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden />
              ) : (
                <Menu className="h-5 w-5" aria-hidden />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E4DDD2] bg-[#FBF8F3] px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                ...navItems,
                {
                  id: "booking" as KlinikView,
                  label: lang === "id" ? "Booking Janji" : "Book Appointment",
                },
              ].map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === "treatments") setCatalogCategory("all");
                      navigateTo(item.id);
                    }}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors",
                      active
                        ? "bg-[#E6EFE9] font-semibold text-[#9B2C3B]"
                        : "text-[#1F2421] hover:bg-white",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#9B2C3B] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {pick(klinik.mainCta, lang)}
              </a>
            </div>
          </div>
        )}
      </header>

      <main
        className="flex-1 pb-20 md:pb-0"
        style={{ viewTransitionName: "demo-cover-klinik" }}
      >
        {activeView === "home" && (
          <>
            <KlinikHero
              onNavigate={navigateTo}
              onSelectPillar={handleSelectPillar}
            />
            <KlinikTrustSnapshot />
            <KlinikServices
              onSelect={setActiveService}
              onViewCatalog={() => {
                setCatalogCategory("all");
                navigateTo("treatments");
              }}
            />
            <KlinikBookingFlowView
              initialServiceId={preselectedServiceId}
              initialDoctorId={preselectedDoctorId}
            />
            <KlinikTestimonials />
          </>
        )}

        {activeView === "treatments" && (
          <KlinikTreatmentCatalogView
            initialCategory={catalogCategory}
            onInspectService={setActiveService}
            onBookService={handleBookService}
          />
        )}

        {activeView === "doctors" && (
          <>
            <KlinikExperts onBookWithDoctor={handleBookDoctor} />
            <KlinikBookingSteps />
          </>
        )}

        {activeView === "branches" && (
          <>
            <section className="bg-[#FBF8F3] py-14 sm:py-20">
              <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
                <div className="max-w-2xl">
                  <h1
                    style={SERIF_STYLE}
                    className="text-balance text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1F2421]"
                  >
                    {lang === "id"
                      ? "Dua cabang aktif di Bandung & Jakarta Selatan"
                      : "Two operating branches in Bandung & South Jakarta"}
                  </h1>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                  {CLINIC_BRANCHES.map((branch) => (
                    <article
                      key={branch.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E4DDD2] bg-white p-6 sm:p-7"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#9B2C3B]">
                          {branch.city}
                        </p>
                        <h2
                          style={SERIF_STYLE}
                          className="mt-1 text-2xl font-semibold text-[#1F2421]"
                        >
                          {pick(branch.name, lang)}
                        </h2>
                        <div className="mt-4 space-y-2.5 text-sm text-[#465049]">
                          <p className="flex items-start gap-2.5">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                              aria-hidden
                            />
                            <span>{branch.address}</span>
                          </p>
                          <p className="flex items-start gap-2.5">
                            <Clock
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                              aria-hidden
                            />
                            <span>{pick(branch.hours, lang)}</span>
                          </p>
                          <p className="flex items-start gap-2.5">
                            <Phone
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                              aria-hidden
                            />
                            <span className="tabular-nums">{branch.phone}</span>
                          </p>
                        </div>
                      </div>

                      <ul className="mt-5 grid grid-cols-2 gap-2 border-t border-[#ECE6DC] pt-4 text-xs text-[#1F2421]">
                        {pick(branch.facilities, lang).map((fac) => (
                          <li key={fac} className="flex items-center gap-1.5">
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#9B2C3B]"
                              aria-hidden
                            />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <KlinikSchedule />
            <KlinikContact />
          </>
        )}

        {activeView === "articles" && (
          <KlinikArticlesView onBookClick={() => navigateTo("booking")} />
        )}

        {activeView === "booking" && (
          <>
            <KlinikBookingFlowView
              initialServiceId={preselectedServiceId}
              initialDoctorId={preselectedDoctorId}
            />
            <KlinikFAQ />
            <KlinikDisclaimer />
          </>
        )}
      </main>

      {/* Bespoke Botanical Editorial Footer */}
      <footer className="border-t border-[#2E3631] bg-[#1F2421] text-[#FBF8F3]">
        <div className="mx-auto max-w-[82rem] px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3B453F] bg-[#2A312D] text-[#E6EFE9]">
                  <BotanicalMark className="h-5 w-5" />
                </span>
                <span
                  style={SERIF_STYLE}
                  className="text-2xl font-semibold text-[#FBF8F3]"
                >
                  {pick(klinik.name, lang)}
                </span>
              </div>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#D2DDD5]">
                {pick(klinik.tagline, lang)}. {pick(klinik.disclaimer, lang)}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#9B2C3B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#822330]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {pick(klinik.mainCta, lang)}
              </a>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#E6EFE9]">
                {lang === "id" ? "Navigasi Klinik" : "Clinic Menu"}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#D2DDD5]">
                {[
                  ...navItems,
                  {
                    id: "booking" as KlinikView,
                    label: lang === "id" ? "Booking Janji" : "Book Appointment",
                  },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#E6EFE9]">
                {lang === "id" ? "Lokasi & Jam Admin" : "Locations & Hours"}
              </p>
              <div className="mt-3 space-y-2.5 text-sm text-[#D2DDD5]">
                <p>{pick(klinik.address, lang)}</p>
                <p>Jl. Dharmawangsa Raya No. 42, Jakarta Selatan</p>
                <p className="tabular-nums">
                  {pick(klinik.adminHours, lang)} · {pick(klinik.phone, lang)}
                </p>
                <p>{pick(klinik.email, lang)}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#323A35] pt-6 text-xs text-[#B6C4BA] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {pick(klinik.name, lang)}.{" "}
              {lang === "id"
                ? "Layanan informasi & reservasi non-emergency."
                : "Non-emergency clinic information & scheduling."}
            </p>
            <p>{pick(klinik.demoDisclaimer, lang)}</p>
          </div>
        </div>
      </footer>

      {/* Mobile quick sticky action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E4DDD2] bg-[#FBF8F3]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo("booking")}
            className="flex-1 rounded-full bg-[#9B2C3B] px-4 py-2.5 text-xs font-semibold text-white"
          >
            {lang === "id" ? "Booking Slot Klinik" : "Book Clinic Slot"}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D5CCC0] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2421]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>

      <KlinikServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={handleBookService}
      />

      <PortfolioReturnPill slug="klinik" />
    </div>
  );
}

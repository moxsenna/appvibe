import { useEffect, useMemo, useState } from "react";
import { brand } from "@/data/demos/company-profile/brand";
import { services } from "@/data/demos/company-profile/services";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import {
  CompanyProfileHeader,
  type CompanyNavItem,
} from "@/components/demos/company-profile/CompanyProfileHeader";
import { CompanyProfileFooter } from "@/components/demos/company-profile/CompanyProfileFooter";
import { CompanyProfileHero } from "@/components/demos/company-profile/CompanyProfileHero";
import { CompanyProfileTrustBar } from "@/components/demos/company-profile/CompanyProfileTrustBar";
import { CompanyProfileProblemSection } from "@/components/demos/company-profile/CompanyProfileProblemSection";
import { CompanyProfileServicesOverview } from "@/components/demos/company-profile/CompanyProfileServicesOverview";
import { CompanyProfileServiceDetail } from "@/components/demos/company-profile/CompanyProfileServiceDetail";
import {
  CompanyProfileEstimator,
  type EstimatorResultPayload,
} from "@/components/demos/company-profile/CompanyProfileEstimator";
import { CompanyProfileWhyUs } from "@/components/demos/company-profile/CompanyProfileWhyUs";
import { CompanyProfileProcessTimeline } from "@/components/demos/company-profile/CompanyProfileProcessTimeline";
import { CompanyProfilePortfolio } from "@/components/demos/company-profile/CompanyProfilePortfolio";
import { CompanyProfileCaseStudies } from "@/components/demos/company-profile/CompanyProfileCaseStudies";
import {
  CompanyProfileInsightsView,
  CompanyProfileTeamView,
} from "@/components/demos/company-profile/CompanyProfileTeamAndInsights";
import { CompanyProfileTestimonials } from "@/components/demos/company-profile/CompanyProfileTestimonials";
import { CompanyProfileFAQ } from "@/components/demos/company-profile/CompanyProfileFAQ";
import {
  CompanyProfileInquiryForm,
  type InquiryPrefill,
} from "@/components/demos/company-profile/CompanyProfileInquiryForm";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

type CompanyView =
  | "home"
  | "services"
  | "cases"
  | "team"
  | "insights"
  | "consult";

export function CompanyProfileDemoPage() {
  const { lang } = useLang();
  const [activeView, setActiveView] = useState<CompanyView>("home");
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(
    services[0].slug,
  );
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(
    null,
  );
  const [formKey, setFormKey] = useState(0);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(brand.heroWhatsappIntro[lang]),
    [lang],
  );

  useEffect(() => {
    const titleId = `${brand.name.id} — ${brand.tagline.id}`;
    const titleEn = `${brand.name.en} — ${brand.tagline.en}`;
    applyPageMeta(
      {
        id: { title: titleId, description: brand.oneLiner.id },
        en: { title: titleEn, description: brand.oneLiner.en },
        paths: {
          id: routes.demoDetail("id", "company-profile"),
          en: routes.demoDetail("en", "company-profile"),
        },
      },
      lang,
    );
    trackEvent("demo_open", {
      slug: "company-profile",
      location: "demo_full_page",
      status: "live",
    });
  }, [lang]);

  const navItems: CompanyNavItem[] =
    lang === "id"
      ? [
          { id: "home", label: "Beranda" },
          { id: "services", label: "Praktik & Scope" },
          { id: "cases", label: "Studi Kasus" },
          { id: "team", label: "Partner" },
          { id: "insights", label: "Insight" },
          { id: "consult", label: "Konsultasi" },
        ]
      : [
          { id: "home", label: "Home" },
          { id: "services", label: "Practice & Scope" },
          { id: "cases", label: "Case Studies" },
          { id: "team", label: "Partners" },
          { id: "insights", label: "Insights" },
          { id: "consult", label: "Consult" },
        ];

  const handleApplyEstimator = (payload: EstimatorResultPayload) => {
    setInquiryPrefill(payload);
    setFormKey((k) => k + 1);
    setActiveView("consult");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookPartner = (partnerName: string) => {
    setInquiryPrefill({
      message:
        lang === "id"
          ? `Saya ingin menjadwalkan diskusi awal bersama ${partnerName}.`
          : `I would like to schedule an initial discussion with ${partnerName}.`,
    });
    setFormKey((k) => k + 1);
    setActiveView("consult");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectView = (id: string) => {
    setActiveView(id as CompanyView);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#111315] selection:bg-[#065F46]/15 selection:text-[#111315]">
      <CompanyProfileHeader
        navItems={navItems}
        activeView={activeView}
        onSelectView={handleSelectView}
        ctaLabel={lang === "id" ? "Jadwalkan Konsultasi" : "Book Consultation"}
        whatsappUrl={whatsappUrl}
      />

      <main>
        {activeView === "home" && (
          <>
            <CompanyProfileHero
              onNavigate={(view) => setActiveView(view as CompanyView)}
            />
            <CompanyProfileTrustBar />
            <CompanyProfileProblemSection />
            <CompanyProfileServicesOverview
              onSelectService={(slug) => {
                setSelectedServiceSlug(slug);
                setActiveView("services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <CompanyProfileEstimator onApplyToConsult={handleApplyEstimator} />
            <CompanyProfileCaseStudies />
            <CompanyProfileTestimonials />
            <CompanyProfileInquiryForm key={formKey} prefill={inquiryPrefill} />
          </>
        )}

        {activeView === "services" && (
          <>
            <CompanyProfileServicesOverview
              onSelectService={setSelectedServiceSlug}
            />
            <CompanyProfileServiceDetail
              activeSlug={selectedServiceSlug}
              onSelectService={setSelectedServiceSlug}
            />
            <CompanyProfileEstimator onApplyToConsult={handleApplyEstimator} />
            <CompanyProfileProcessTimeline />
          </>
        )}

        {activeView === "cases" && (
          <>
            <CompanyProfileCaseStudies />
            <CompanyProfilePortfolio />
            <CompanyProfileTestimonials />
          </>
        )}

        {activeView === "team" && (
          <>
            <CompanyProfileTeamView onBookPartner={handleBookPartner} />
            <CompanyProfileWhyUs />
          </>
        )}

        {activeView === "insights" && (
          <CompanyProfileInsightsView
            onRequestConsult={() => {
              setActiveView("consult");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "consult" && (
          <>
            <CompanyProfileInquiryForm key={formKey} prefill={inquiryPrefill} />
            <CompanyProfileFAQ />
          </>
        )}
      </main>

      <CompanyProfileFooter
        navItems={navItems}
        onSelectView={handleSelectView}
        whatsappUrl={whatsappUrl}
      />

      <PortfolioReturnPill slug="company-profile" />
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { campaign } from "@/data/demos/webinar-landing/campaign";
import type { TicketTierId } from "@/data/demos/webinar-landing/ticketsAndCurriculum";
import { PortfolioReturnPill } from "@/components/demos/DemoShell";
import {
  WebinarMobileStickyBar,
  WebinarStageFooter,
  WebinarStageHeader,
  type WebinarNavItem,
} from "@/components/demos/webinar-landing/WebinarLandingStageChrome";
import { WebinarLandingHero } from "@/components/demos/webinar-landing/WebinarLandingHero";
import { WebinarLandingProblemSection } from "@/components/demos/webinar-landing/WebinarLandingProblemSection";
import { WebinarLandingWhoIsThisFor } from "@/components/demos/webinar-landing/WebinarLandingWhoIsThisFor";
import { WebinarLandingBenefits } from "@/components/demos/webinar-landing/WebinarLandingBenefits";
import { WebinarLandingTestimonials } from "@/components/demos/webinar-landing/WebinarLandingTestimonials";
import { WebinarLandingSpeakers } from "@/components/demos/webinar-landing/WebinarLandingSpeakers";
import { WebinarLandingBonuses } from "@/components/demos/webinar-landing/WebinarLandingBonuses";
import { WebinarLandingAgenda } from "@/components/demos/webinar-landing/WebinarLandingAgenda";
import { WebinarLandingFAQ } from "@/components/demos/webinar-landing/WebinarLandingFAQ";
import { WebinarLandingFollowUpTimeline } from "@/components/demos/webinar-landing/WebinarLandingFollowUpTimeline";
import {
  WebinarCurriculumView,
  WebinarTicketCheckoutView,
} from "@/components/demos/webinar-landing/WebinarLandingTicketsAndCurriculum";
import "@/components/demos/webinar-landing/webinar-stage.css";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { routes } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

type WebinarView = WebinarNavItem["id"];

export function WebinarLandingDemoPage() {
  const { lang } = useLang();
  const [activeView, setActiveView] = useState<WebinarView>("overview");
  const [selectedTierId, setSelectedTierId] = useState<TicketTierId>("vip");

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        lang === "id"
          ? "Halo SkillPath Studio, saya ingin bertanya tentang Masterclass AI & Otomasi Bisnis."
          : "Hello SkillPath Studio, I would like to ask about the Business AI & Automation Masterclass.",
      ),
    [lang],
  );

  useEffect(() => {
    const titleId = `${campaign.eventName.id} — ${campaign.organizer.id}`;
    const titleEn = `${campaign.eventName.en} — ${campaign.organizer.en}`;
    applyPageMeta(
      {
        id: {
          title: titleId,
          description: campaign.valueProposition.id,
        },
        en: {
          title: titleEn,
          description: campaign.valueProposition.en,
        },
        paths: {
          id: routes.demoDetail("id", "webinar-landing"),
          en: routes.demoDetail("en", "webinar-landing"),
        },
      },
      lang,
    );
    trackEvent("demo_open", {
      slug: "webinar-landing",
      location: "demo_full_page",
      status: "live",
    });
  }, [lang]);

  const navItems: WebinarNavItem[] =
    lang === "id"
      ? [
          { id: "overview", label: "Ringkasan" },
          { id: "curriculum", label: "Kurikulum & Sesi" },
          { id: "speakers", label: "Pembicara" },
          { id: "tickets", label: "Tiket & Tim" },
          { id: "faq", label: "FAQ" },
        ]
      : [
          { id: "overview", label: "Overview" },
          { id: "curriculum", label: "Curriculum" },
          { id: "speakers", label: "Speakers" },
          { id: "tickets", label: "Tickets & Teams" },
          { id: "faq", label: "FAQ" },
        ];

  const handleReserveWithTier = (tierId?: TicketTierId) => {
    if (tierId) {
      setSelectedTierId(tierId);
    }
    if (activeView === "overview") {
      const target = document.getElementById("daftar");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    setActiveView("tickets");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="skillpath-stage flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
      <WebinarStageHeader
        navItems={navItems}
        activeView={activeView}
        onSelectView={(id) => setActiveView(id)}
        onReserveSeat={() => handleReserveWithTier()}
      />

      <main
        className="flex-1"
        style={{ viewTransitionName: "demo-cover-webinar-landing" }}
      >
        {activeView === "overview" && (
          <>
            <WebinarLandingHero
              selectedTierId={selectedTierId}
              onSelectTier={setSelectedTierId}
              onReserveWithTier={handleReserveWithTier}
              onNavigate={(view) => setActiveView(view as WebinarView)}
            />
            <WebinarLandingProblemSection />
            <WebinarLandingWhoIsThisFor />
            <WebinarLandingBenefits />
            <WebinarCurriculumView
              onSelectTickets={() => {
                setActiveView("tickets");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <WebinarLandingSpeakers />
            <WebinarTicketCheckoutView
              selectedTierId={selectedTierId}
              onSelectTier={setSelectedTierId}
            />
            <WebinarLandingTestimonials />
          </>
        )}

        {activeView === "curriculum" && (
          <>
            <WebinarCurriculumView
              onSelectTickets={() => {
                setActiveView("tickets");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <WebinarLandingAgenda />
            <WebinarLandingBonuses />
          </>
        )}

        {activeView === "speakers" && (
          <>
            <WebinarLandingSpeakers />
            <WebinarLandingTestimonials />
          </>
        )}

        {activeView === "tickets" && (
          <>
            <WebinarTicketCheckoutView
              selectedTierId={selectedTierId}
              onSelectTier={setSelectedTierId}
            />
            <WebinarLandingFollowUpTimeline />
          </>
        )}

        {activeView === "faq" && (
          <>
            <WebinarLandingFAQ />
            <WebinarLandingFollowUpTimeline />
          </>
        )}
      </main>

      <WebinarStageFooter
        navItems={navItems}
        onSelectView={(id) => setActiveView(id)}
        whatsappUrl={whatsappUrl}
      />

      <WebinarMobileStickyBar
        whatsappUrl={whatsappUrl}
        onReserveSeat={() => handleReserveWithTier()}
      />

      <PortfolioReturnPill slug="webinar-landing" />
    </div>
  );
}

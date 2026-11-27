import { useMemo } from "react";
import { ArrowRight, Check, MessageCircle, Users, Video } from "lucide-react";
import {
  campaign,
  getUpcomingSaturdayTarget,
  getUpcomingWebinarDateLabel,
} from "@/data/demos/webinar-landing/campaign";
import { speakers } from "@/data/demos/webinar-landing/speakers";
import {
  ticketTiers,
  type TicketTierId,
} from "@/data/demos/webinar-landing/ticketsAndCurriculum";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";
import { WebinarLandingCountdown } from "@/components/demos/webinar-landing/WebinarLandingCountdown";

type WebinarLandingHeroProps = {
  selectedTierId: TicketTierId;
  onSelectTier: (tierId: TicketTierId) => void;
  onReserveWithTier: (tierId: TicketTierId) => void;
  onNavigate?: (view: string) => void;
};

export function WebinarLandingHero({
  selectedTierId,
  onSelectTier,
  onReserveWithTier,
  onNavigate,
}: WebinarLandingHeroProps) {
  const { lang } = useLang();
  const copy = webinarLandingCopy;
  const targetDate = useMemo(() => getUpcomingSaturdayTarget(), []);
  const targetIso = targetDate.toISOString();
  const dateLabel = getUpcomingWebinarDateLabel(lang, targetDate);
  const whatsappUrl = buildWhatsAppUrl(copy.hero.whatsappInquiry[lang]);

  const activeTier =
    ticketTiers.find((t) => t.id === selectedTierId) ?? ticketTiers[1];

  const quotaFootnote = copy.hero.quotaFootnote[lang].replace(
    "{remaining}",
    String(campaign.quotaSimulatedRemaining),
  );

  return (
    <section
      id="top"
      className="sp-stage-enter border-b border-[#27272A] bg-[#09090B] text-[#FAFAFA]"
    >
      <Container className="py-10 sm:py-14 lg:py-16">
        {/* Top stage schedule bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2 font-medium text-[#FAFAFA]">
              <Video className="h-3.5 w-3.5 text-[#BEF264]" aria-hidden />
              <span className="sp-mono">
                {dateLabel} · {campaign.time[lang]}
              </span>
            </span>
            <span className="text-[#A1A1AA]">{campaign.platform[lang]}</span>
          </div>
          <span className="sp-mono inline-flex items-center gap-1.5 text-[#BEF264]">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {campaign.quotaSimulatedRemaining}/{campaign.quota}{" "}
            {lang === "id" ? "kursi tersedia" : "seats open"}
          </span>
        </div>

        {/* Main Asymmetric 12-Col Conference Stage */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Giant Headline + Tabular Countdown + Direct Tier Quick-Pick */}
          <div className="lg:col-span-7">
            <h1 className="sp-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.01] tracking-[-0.035em] text-[#FAFAFA] text-balance">
              {campaign.heroHeadline[lang]}
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {campaign.valueProposition[lang]}
            </p>

            {/* Inline Tabular Countdown Strip */}
            <div className="mt-7 max-w-xl">
              <WebinarLandingCountdown targetIso={targetIso} variant="strip" />
            </div>

            {/* Direct Ticket Tier Quick-Pick */}
            <div className="mt-7">
              <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                <span className="font-medium text-[#FAFAFA]">
                  {lang === "id"
                    ? "Pilih akses tiket langsung:"
                    : "Quick-pick pass tier:"}
                </span>
                <span className="sp-mono text-[#A1A1AA]">{quotaFootnote}</span>
              </div>

              <div
                className="mt-2.5 grid gap-2 sm:grid-cols-3"
                role="radiogroup"
                aria-label={lang === "id" ? "Pilihan paket tiket" : "Ticket tier quick-pick"}
              >
                {ticketTiers.map((tier) => {
                  const isSelected = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectTier(tier.id)}
                      className={cn(
                        "flex flex-col justify-between border px-3.5 py-3 text-left transition-colors",
                        isSelected
                          ? "border-[#BEF264] bg-[#121216] text-[#FAFAFA]"
                          : "border-[#27272A] bg-[#121216]/60 text-[#A1A1AA] hover:border-[#3F3F46] hover:text-[#FAFAFA]",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#FAFAFA]">
                          {tier.name[lang]}
                        </span>
                        <span
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center border",
                            isSelected
                              ? "border-[#BEF264] bg-[#BEF264] text-[#09090B]"
                              : "border-[#3F3F46] bg-transparent",
                          )}
                          aria-hidden
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "sp-mono mt-2 text-sm font-medium",
                          isSelected ? "text-[#BEF264]" : "text-[#FAFAFA]",
                        )}
                      >
                        {tier.priceLabel[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stage Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onReserveWithTier(activeTier.id)}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#BEF264] px-6 py-3 text-sm font-bold text-[#09090B] transition-colors hover:bg-[#D9F99D]"
              >
                <span>
                  {campaign.ctaPrimary[lang]} — {activeTier.name[lang]}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => {
                    onNavigate("curriculum");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#27272A] bg-[#121216] px-5 py-3 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#FAFAFA]"
                >
                  {lang === "id" ? "Bedah 6 Modul" : "Inspect 6 Modules"}
                </button>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "wl_hero_secondary",
                    slug: "webinar-landing",
                  })
                }
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#27272A] bg-transparent px-4 py-3 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#BEF264] hover:text-[#BEF264]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                {campaign.ctaSecondary[lang]}
              </a>
            </div>
          </div>

          {/* Right: Dual-Speaker Portrait Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-px border border-[#27272A] bg-[#27272A] sm:grid-cols-2">
              {speakers.map((speaker) => (
                <article
                  key={speaker.name}
                  className="flex flex-col bg-[#121216]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#27272A] bg-[#09090B]">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="h-full w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h2 className="sp-display text-base font-bold text-[#FAFAFA]">
                        {speaker.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-[#BEF264]">
                        {speaker.role[lang]}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#FAFAFA]">
                        {speaker.sessionTitle[lang]}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-[#27272A] pt-2.5">
                      <p className="text-[11px] leading-snug text-[#A1A1AA]">
                        {speaker.credential[lang]}
                      </p>
                      <p className="sp-mono mt-1.5 text-[11px] text-[#BEF264]">
                        {speaker.sessionSlot[lang]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

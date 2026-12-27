import { DeferredCanvas } from "@/components/webgl/DeferredCanvas";
import { lazy, useCallback, useRef } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { OwnerSpot, type OwnerSpotProps } from "@/components/character/OwnerSpot";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { homeFinalCta } from "@/data/home";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { routes } from "@/lib/routes";
import { playUiClick } from "@/lib/sound";
import { buildWhatsAppUrl, getHomeConsultationMessage } from "@/lib/whatsapp";

const AmbientHorizonCanvas = lazy(
  () => import("@/components/webgl/AmbientHorizonCanvas"),
);

export function ConsultationCTA({ location = "home_final" }: { location?: string }) {
  const { lang } = useLang();
  const isId = lang === "id";
  const consultRef = useRef<HTMLAnchorElement>(null);
  // Phone in one hand, the other keeps pointing at the WhatsApp button.
  const direct = useCallback<OwnerSpotProps["direct"]>(({ since, look, aimAt }) => {
    const button = consultRef.current?.getBoundingClientRect();
    if (!button || since < 0.35) return { phone: true, smile: 0.5 };
    const point = aimAt(button.right, button.top + button.height / 2);
    // every few seconds he glances from the visitor to the button himself
    if (since % 7 < 1.3) look.copy(point);
    return { phone: true, smile: 0.7, point };
  }, []);
  const waUrl = buildWhatsAppUrl(getHomeConsultationMessage(lang));

  const proofPoints = isId
    ? [
        "Garansi bug 30 hari pasca go-live",
        "Full source code milik Anda",
        "Revisi 2–3x sampai cocok",
      ]
    : [
        "30-day bug-fix warranty after go-live",
        "Full source code ownership for you",
        "2–3 revision rounds until it fits",
      ];

  return (
    <section
      data-surface="obsidian"
      className="relative overflow-x-clip border-t border-mint-rim/24 bg-obsidian-radial bg-arch-grid text-[#F6F7F8]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <DeferredCanvas fallback={null}>
          <AmbientHorizonCanvas intensity={1.15} />
        </DeferredCanvas>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,17,22,0.80) 0%, rgba(13,17,22,0.38) 48%, rgba(13,17,22,0.90) 100%)",
          }}
        />
      </div>

      <Container className="relative z-10 py-20 lg:py-28">
        <div className="relative border border-mint-rim/24 bg-[#131A22]/75 p-7 backdrop-blur-[2px] sm:p-10 lg:p-12">
          <span className="arch-bracket arch-bracket--tl text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--tr text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--bl text-mint-rim/70" aria-hidden="true" />
          <span className="arch-bracket arch-bracket--br text-mint-rim/70" aria-hidden="true" />

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
              <TextScramble
                text={isId ? "[KONSULTASI // WHATSAPP-FIRST]" : "[CONSULTATION // WHATSAPP-FIRST]"}
                trigger="inview"
              />
            </p>

            <h2 className="mt-3 py-0.5 font-onest text-[clamp(2.15rem,4.6vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.038em] text-[#F6F7F8]">
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {pick(homeFinalCta.title, lang)}
              </KineticText>
            </h2>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#CBD5DC] sm:text-lg">
              {pick(homeFinalCta.body, lang)}
            </p>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-y border-mint-rim/20 py-3.5">
              {proofPoints.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#E3F3F6]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-mint-glow" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <MagneticButton strength={0.28}>
                <a
                  ref={consultRef}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  onClick={() => {
                    playUiClick();
                    trackEvent("cta_whatsapp_click", { location: `${location}_primary` });
                  }}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[2px] bg-mint-glow px-6 py-3 text-[15px] font-bold text-[#0D1116] shadow-[0_14px_40px_-14px_rgba(147,196,205,0.55)] transition-colors hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {pick(homeFinalCta.primary, lang)}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <Link
                to={routes.portfolio(lang)}
                data-cursor="view"
                onClick={() => {
                  playUiClick();
                  trackEvent("portfolio_view", { location: `${location}_secondary` });
                }}
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-mint-rim/45 pb-0.5 text-[15px] font-semibold text-mint-glow transition-colors hover:border-white hover:text-white"
              >
                {pick(homeFinalCta.secondary, lang)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          {location === "home_final" && (
            <OwnerSpot
              className="relative -mb-7 ml-auto mt-8 h-64 w-52 sm:-mb-10 lg:absolute lg:bottom-0 lg:right-6 lg:m-0 lg:h-[94%] lg:w-[26rem] xl:right-14"
              still="/images/about/owner-phone.webp"
              direct={direct}
            />
          )}
        </div>
      </Container>
    </section>
  );
}

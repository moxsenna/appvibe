import { Suspense, lazy } from "react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { useMotionCapabilities } from "@/lib/motion";
import { playUiClick, playUiHover } from "@/lib/sound";
import { buildWhatsAppUrl, getHomeConsultationMessage } from "@/lib/whatsapp";
import "@/styles/studio-hero.css";

const HeroWebGLCanvas = lazy(() => import("@/components/webgl/HeroWebGLCanvas"));

export interface HomeHeroProps {
  activeAccent?: string;
}

export function HomeHero({ activeAccent = "#7FB3BC" }: HomeHeroProps) {
  const { lang } = useLang();
  const { scrollTo } = useSmoothScroll();
  const { reducedMotion } = useMotionCapabilities();
  const isId = lang === "id";

  return (
    <section
      data-surface="obsidian"
      className="studio-hero bg-obsidian-radial bg-arch-grid"
      aria-labelledby="studio-title"
    >
      {/* Full-Bleed Interactive 3D WebGL Stage */}
      <div className="studio-hero__canvas">
        <div
          className="studio-hero__canvas-stage"
          data-cursor="drag-3d"
          data-cursor-label={isId ? "GESER 3D · KLIK" : "DRAG 3D · RIPPLE"}
        >
          <Suspense fallback={<div className="studio-hero__webgl-fallback" />}>
            <HeroWebGLCanvas
              activeAccent={activeAccent}
              intensity={1.08}
              interactive
              className="pointer-events-auto h-full w-full"
            />
          </Suspense>
        </div>
        <div className="studio-hero__scrim" aria-hidden="true" />
      </div>

      <Container className="studio-hero__inner">
        <div className="studio-hero__editorial">
          <div className="studio-hero__telemetry pointer-events-auto">
            <span
              className="studio-hero__pulse animate-pulse motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>[APPVIBE.STUDIO // ID · EN]</span>
            <span className="studio-hero__telemetry-sep" aria-hidden="true">
              /
            </span>
            <TextScramble
              text={isId ? "21 BUILD INTERAKTIF" : "21 INTERACTIVE BUILDS"}
              trigger="mount"
              className="studio-hero__telemetry-sub"
            />
          </div>

          <h1 id="studio-title" className="studio-hero__title pointer-events-auto">
            <KineticText as="span" splitBy="words" immediate className="block">
              {isId ? (
                <>
                  Website &amp; software custom —{" "}
                  <em className="font-serif-accent italic font-normal text-mint-glow studio-hero__accent-word pr-[0.06em]">
                    untuk bisnis yang ingin tumbuh.
                  </em>
                </>
              ) : (
                <>
                  Websites &amp; custom software —{" "}
                  <em className="font-serif-accent italic font-normal text-mint-glow studio-hero__accent-word pr-[0.06em]">
                    built around how you grow.
                  </em>
                </>
              )}
            </KineticText>
          </h1>

          <div className="studio-hero__brief pointer-events-auto">
            <p>
              {isId
                ? "Bantu calon pelanggan memahami dan memilih layanan Anda sejak klik pertama. Permudah kerja tim lewat dashboard, ERP, dan CRM yang mengikuti alur bisnis Anda."
                : "Help prospects understand and choose your services from the first click. Equip your team with dashboards, ERP, and CRM systems shaped around how you operate."}
            </p>

            <div className="studio-hero__actions">
              <MagneticButton strength={0.28}>
                <a
                  className="studio-hero__consult"
                  href={buildWhatsAppUrl(getHomeConsultationMessage(lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  onClick={() =>
                    trackEvent("cta_whatsapp_click", {
                      location: "home_hero_primary",
                    })
                  }
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  {isId ? "Konsultasi gratis via WhatsApp" : "Free WhatsApp consultation"}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </MagneticButton>

              <a
                className="studio-hero__jump"
                href="#studio-instrument"
                data-cursor="explore"
                onMouseEnter={() => playUiHover()}
                onClick={(event) => {
                  event.preventDefault();
                  playUiClick();
                  scrollTo("#studio-instrument", {
                    offset: -64,
                    immediate: reducedMotion,
                  });
                }}
              >
                {isId ? "Jelajahi 4 demo unggulan" : "Explore 4 flagship demos"}
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <p className="studio-hero__meta">
              {isId
                ? "Demo interaktif di setiap proyek · Tanpa jargon teknis · 100% kepemilikan kode"
                : "Interactive demo on every build · Plain-language process · Full code ownership"}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

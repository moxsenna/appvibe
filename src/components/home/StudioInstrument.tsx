import { Suspense, lazy, useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  Monitor,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { portfolioItems } from "@/data/portfolio";
import { pick } from "@/i18n/localized";
import type { Lang } from "@/i18n/types";
import { trackEvent } from "@/lib/analytics";
import { useMotionCapabilities } from "@/lib/motion";
import { routes } from "@/lib/routes";
import { playUiClick, playUiHover } from "@/lib/sound";
import "@/styles/studio-hero.css";

const ProjectShaderPlane = lazy(() => import("@/components/webgl/ProjectShaderPlane"));

type SampleSpec = {
  slug: string;
  name: string;
  domain: string;
  accent: string;
  isClient?: boolean;
  label: { id: string; en: string };
  note: { id: string; en: string };
  highlights: { id: readonly string[]; en: readonly string[] };
};

const SAMPLES: readonly SampleSpec[] = [
  {
    slug: "banyu-villa",
    name: "Banyu Villa",
    domain: "banyuvilla.demo",
    accent: "#7FB3BC",
    label: { id: "Hospitality", en: "Hospitality" },
    note: {
      id: "Cek ketersediaan tarif musiman dan jelajahi koleksi vila butik.",
      en: "Check seasonal rates, explore suites, and test the boutique reservation flow.",
    },
    highlights: {
      id: ["Tarif & ketersediaan", "Galeri arsitektur", "Booking WhatsApp"],
      en: ["Seasonal rate lookup", "Architectural gallery", "Guided WA booking"],
    },
  },
  {
    slug: "digicubes-sr12",
    name: "Digicubes × SR12",
    domain: "sr12inkubatorbisnis.com",
    accent: "#93C4CD",
    isClient: true,
    label: { id: "Portal Mitra", en: "Partner Portal" },
    note: {
      id: "Portal produksi non-MLM: Dual Auth WA/Email, 4 peran RBAC, grosir Step-Down 5 tier, SR12 University LMS & bot WA/Telegram.",
      en: "Live non-MLM portal: Dual WA/Email auth, 4 RBAC roles, 5-tier Step-Down wholesale, SR12 University LMS & WA/Telegram bots.",
    },
    highlights: {
      id: [
        "Dual Auth WA & Email",
        "4 RBAC · 5 Tier Step-Down",
        "LMS + CSV & PDF Privat",
        "Baileys WA · Telegram · AES-256",
      ],
      en: [
        "Dual WA & Email Auth",
        "4 RBAC · 5-Tier Step-Down",
        "LMS + CSV & Private PDF",
        "Baileys WA · Telegram · AES-256",
      ],
    },
  },
  {
    slug: "natura-skin-clinic",
    name: "Natura Skin Clinic",
    domain: "naturaclinic.demo",
    accent: "#6DA5AF",
    label: { id: "Klinik & Booking", en: "Clinic & Booking" },
    note: {
      id: "Pilih perawatan estetika, lihat profil dokter, dan coba alur reservasi.",
      en: "Compare aesthetic treatments, check practitioner profiles, and try booking a visit.",
    },
    highlights: {
      id: ["Katalog treatment", "Profil dokter & jadwal", "Reservasi terarah"],
      en: ["Treatment menu", "Practitioner schedules", "Calm booking flow"],
    },
  },
  {
    slug: "nusantara-roastery-erp",
    name: "Nusantara Roastery ERP",
    domain: "umkm-erp.internal",
    accent: "#A7D3DB",
    label: { id: "Custom ERP", en: "Custom ERP" },
    note: {
      id: "8 Bill of Materials, Batch QC, margin B2B/B2C & rekap PPh Final UMKM 0,5%.",
      en: "8 Bills of Materials, Batch QC routing, B2B/B2C margins & 0.5% PPh Final reporting.",
    },
    highlights: {
      id: ["8 BOM & Batch QC", "Margin B2B/B2C", "PPh Final 0,5% + PDF"],
      en: ["8 BOMs & Batch QC", "B2B/B2C margins", "0.5% PPh Final PDF"],
    },
  },
];

export type DemoDeviceView = "desktop" | "mobile";

export function StudioInstrument({
  lang,
  onAccentChange,
}: {
  lang: Lang;
  onAccentChange?: (accent: string) => void;
}) {
  const [selected, setSelected] = useState(0);
  const [deviceView, setDeviceView] = useState<DemoDeviceView>("desktop");
  const [stageHovered, setStageHovered] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const { finePointer, reducedMotion } = useMotionCapabilities();
  const isId = lang === "id";
  const sample = SAMPLES[selected];
  const project = portfolioItems.find(({ slug }) => slug === sample.slug);

  useEffect(() => {
    onAccentChange?.(sample.accent);
  }, [sample.accent, onAccentChange]);

  useEffect(() => {
    const stage = viewport.current;
    if (!stage) return;
    const motion = window.matchMedia(
      "(min-width: 54rem) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    function update() {
      frame = 0;
      if (!motion.matches || !stage) return;
      const rect = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      stage.style.setProperty("--scroll-shift", `${progress * 26}px`);
      stage.style.setProperty("--scroll-scale", String(1 - progress * 0.04));
    }
    function queue() {
      if (motion.matches && !frame) frame = requestAnimationFrame(update);
    }
    function sync() {
      stage?.style.removeProperty("--scroll-shift");
      stage?.style.removeProperty("--scroll-scale");
      queue();
    }
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    motion.addEventListener("change", sync);
    queue();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      motion.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!project) return null;

  function move(event: PointerEvent<HTMLDivElement>) {
    const stage = viewport.current;
    if (!stage || event.pointerType !== "mouse" || !finePointer || reducedMotion) return;
    const { left, top, width, height } = stage.getBoundingClientRect();
    stage.style.setProperty(
      "--tilt-x",
      `${((top + height / 2 - event.clientY) / height) * 8}deg`,
    );
    stage.style.setProperty(
      "--tilt-y",
      `${((event.clientX - left - width / 2) / width) * 11}deg`,
    );
  }

  function enter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      setStageHovered(true);
    }
  }

  function reset() {
    setStageHovered(false);
    viewport.current?.style.removeProperty("--tilt-x");
    viewport.current?.style.removeProperty("--tilt-y");
  }

  const indexLabel = `0${selected + 1}`;
  const statusChipText = sample.isClient
    ? isId
      ? "Proyek Klien Produksi"
      : "Production Client Project"
    : isId
      ? "Studio Showcase · Demo Interaktif"
      : "Studio Showcase · Interactive Demo";

  return (
    <section
      className="studio-theatre bg-obsidian-radial bg-arch-grid"
      id="studio-instrument"
      data-surface="obsidian"
      aria-labelledby="studio-instrument-title"
    >
      <Container>
        <div className="studio-theatre__deck">
          <div>
            <p className="studio-theatre__eyebrow">
              <Crosshair size={14} aria-hidden="true" />
              <TextScramble
                text={
                  isId
                    ? "02 // TEATER DEMO 3D INTERAKTIF"
                    : "02 // 3D INTERACTIVE DEMO THEATRE"
                }
                trigger="inview"
              />
            </p>
            <h2 id="studio-instrument-title" className="studio-theatre__title">
              {isId ? "Uji coba 4 demo unggulan." : "Test-drive 4 flagship demos."}
            </h2>
          </div>

          <div className="studio-theatre__controls">
            <div
              className="studio-theatre__selectors"
              role="group"
              aria-label={isId ? "Pilih proyek unggulan" : "Select a flagship build"}
            >
              {SAMPLES.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={selected === index}
                  aria-controls="studio-instrument-project"
                  onMouseEnter={() => playUiHover()}
                  onClick={() => {
                    playUiClick();
                    setSelected(index);
                  }}
                >
                  <span aria-hidden="true">0{index + 1}</span>
                  {pick(item.label, lang)}
                </button>
              ))}
            </div>

            <div
              className="studio-theatre__device-toggle"
              role="group"
              aria-label={isId ? "Pilih tampilan perangkat" : "Select device frame view"}
            >
              <button
                type="button"
                aria-pressed={deviceView === "desktop"}
                onMouseEnter={() => playUiHover()}
                onClick={() => {
                  playUiClick();
                  setDeviceView("desktop");
                }}
              >
                <Monitor size={13} aria-hidden="true" />
                DESKTOP VIEW
              </button>
              <button
                type="button"
                aria-pressed={deviceView === "mobile"}
                onMouseEnter={() => playUiHover()}
                onClick={() => {
                  playUiClick();
                  setDeviceView("mobile");
                }}
              >
                <Smartphone size={13} aria-hidden="true" />
                MOBILE 3D
              </button>
            </div>
          </div>
        </div>

        <div
          className="studio-theatre__stage"
          ref={viewport}
          onPointerEnter={enter}
          onPointerMove={move}
          onPointerLeave={reset}
          data-cursor="explore"
          aria-hidden="true"
        >
          <div className="studio-theatre__stage-inner">
            <div className="studio-theatre__orbit" />
            <span className="studio-theatre__mark studio-theatre__mark--tl" />
            <span className="studio-theatre__mark studio-theatre__mark--tr" />
            <span className="studio-theatre__index">
              {indexLabel}
              <small> / 0{SAMPLES.length}</small>
            </span>

            <div className="studio-theatre__planes" data-device={deviceView}>
              <div className="studio-theatre__plane studio-theatre__plane--base" />
              <div className="studio-theatre__plane studio-theatre__plane--mid" />
              <div className="studio-theatre__screen">
                {deviceView === "desktop" ? (
                  <div className="studio-theatre__screenbar">
                    <i />
                    <i />
                    <i />
                    <span>{sample.domain}</span>
                    <em>{sample.isClient ? "PROD // 16:9" : "DEMO // 16:9"}</em>
                  </div>
                ) : (
                  <div className="studio-theatre__mobile-notch">
                    <span>09:41</span>
                    <div className="studio-theatre__mobile-pill" />
                    <span>5G · {sample.isClient ? "PROD" : "DEMO"}</span>
                  </div>
                )}

                <div className="studio-theatre__screen-canvas">
                  <Suspense
                    fallback={
                      <img
                        src={project.thumbnail}
                        width={1600}
                        height={1000}
                        alt=""
                        fetchPriority={selected === 0 ? "high" : "auto"}
                        className="block h-full w-full object-cover object-top"
                      />
                    }
                  >
                    <ProjectShaderPlane
                      imageSrc={project.thumbnail}
                      title=""
                      isHovered={stageHovered}
                      accentColor={sample.accent}
                      className="h-full w-full"
                    />
                  </Suspense>
                </div>

                {deviceView === "mobile" && (
                  <div className="studio-theatre__mobile-bar">
                    <span />
                  </div>
                )}
              </div>
            </div>

            <span className="studio-theatre__stamp">
              APPVIBE // {deviceView === "desktop" ? "16:9 STAGE" : "9:15 3D DEVICE"}
            </span>
          </div>
        </div>

        <div className="studio-theatre__project" id="studio-instrument-project">
          <div className="studio-theatre__caption" aria-live="polite" aria-atomic="true">
            <div className="studio-theatre__caption-head">
              <strong>{sample.name}</strong>
              <span
                className={`studio-theatre__status-chip${
                  sample.isClient ? " studio-theatre__status-chip--client" : ""
                }`}
              >
                {statusChipText}
              </span>
            </div>
            <p className="studio-theatre__caption-note">{pick(sample.note, lang)}</p>
            <div className="studio-theatre__highlights">
              {pick(sample.highlights, lang).map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </div>

          <div className="studio-theatre__project-actions">
            <Link
              className="studio-theatre__case-link"
              to={routes.portfolioDetail(lang, project.slug)}
              data-cursor="view"
              onClick={() => playUiClick()}
            >
              {isId ? "Studi Kasus" : "Case Study"} <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <MagneticButton strength={0.26}>
              <Link
                className="studio-theatre__open"
                to={routes.demoDetail(lang, project.slug)}
                data-cursor="demo"
                onClick={() =>
                  trackEvent("demo_open", {
                    location: "home_instrument",
                    slug: project.slug,
                  })
                }
              >
                {isId ? "Buka Demo Interaktif" : "Open Interactive Demo"}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

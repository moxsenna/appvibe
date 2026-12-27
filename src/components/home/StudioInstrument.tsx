import { DeferredCanvas } from "@/components/webgl/DeferredCanvas";
import { lazy, useEffect, useRef, useState, type PointerEvent } from "react";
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
  mobileThumbnail: string;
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
    mobileThumbnail: "/images/demo/banyu-villa-mobile.webp",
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
    mobileThumbnail: "/images/demo/digicubes-sr12-mobile.webp",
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
    mobileThumbnail: "/images/demo/natura-skin-clinic-mobile.webp",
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
    mobileThumbnail: "/images/demo/nusantara-roastery-erp-mobile.webp",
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
  {
    slug: "suryabeku-erp",
    name: "PT SuryaBeku ERP",
    domain: "suryabeku.internal",
    accent: "#0EA5E9",
    mobileThumbnail: "/images/demo/suryabeku-erp-mobile.webp",
    label: { id: "ERP 8 Divisi", en: "8-Div ERP" },
    note: {
      id: "Sistem ERP manufaktur pendingin surya: 8 divisi, 7 multi-level BOM, QC baterai LiFePO4, telemetri IoT & pajak UMKM.",
      en: "Solar cold-chain manufacturing ERP: 8 divisions, 7 multi-level BOMs, LiFePO4 QC, IoT telemetry & SMB tax.",
    },
    highlights: {
      id: ["8 Divisi & Modul Kustom", "7 Multi-Level BOM", "IoT Cold-Chain & QC"],
      en: ["8 Divisions & Custom Modules", "7 Multi-Level BOMs", "Cold-Chain IoT & QC"],
    },
  },
];

/** Demos that are not on the stage, offered as quick links below it. */
const MORE_DEMOS = [
  { slug: "company-profile", name: "Pratama Karya Konsultan" },
  { slug: "webinar-landing", name: "SkillPath Studio" },
  { slug: "properti", name: "GrahaNusa Properti & Karya" },
  { slug: "klinik", name: "NaturaCare Clinic" },
].flatMap(({ slug, name }) => {
  const item = portfolioItems.find((entry) => entry.slug === slug);
  return item ? [{ slug, name, category: item.categoryLabel }] : [];
});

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
  const activeImageSrc =
    deviceView === "mobile" ? sample.mobileThumbnail : project.thumbnail;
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
              {isId ? "Uji coba 5 demo unggulan." : "Test-drive 5 flagship demos."}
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
        >
          <div className="studio-theatre__stage-inner">
            <div className="studio-theatre__orbit" aria-hidden="true" />
            <span className="studio-theatre__mark studio-theatre__mark--tl" aria-hidden="true" />
            <span className="studio-theatre__mark studio-theatre__mark--tr" aria-hidden="true" />
            <span className="studio-theatre__index" aria-hidden="true">
              {indexLabel}
              <small> / 0{SAMPLES.length}</small>
            </span>

            <div className="studio-theatre__planes" data-device={deviceView}>
              <div className="studio-theatre__plane studio-theatre__plane--base" aria-hidden="true" />
              <div className="studio-theatre__plane studio-theatre__plane--mid" aria-hidden="true" />
              <div className="studio-theatre__screen">
                {deviceView === "desktop" ? (
                  <div className="studio-theatre__screenbar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{sample.domain}</span>
                    <em>{sample.isClient ? "PROD // 16:9" : "DEMO // 16:9"}</em>
                  </div>
                ) : (
                  <div className="studio-theatre__mobile-notch" aria-hidden="true">
                    <span>09:41</span>
                    <div className="studio-theatre__mobile-pill" />
                    <span>5G · {sample.isClient ? "PROD" : "DEMO"}</span>
                  </div>
                )}

                <Link
                  className="studio-theatre__screen-link"
                  to={routes.demoDetail(lang, project.slug)}
                  data-cursor="demo"
                  aria-label={
                    isId
                      ? `Buka demo interaktif ${sample.name} (${deviceView === "mobile" ? "Tampilan Mobile" : "Tampilan Desktop"})`
                      : `Open interactive demo for ${sample.name} (${deviceView === "mobile" ? "Mobile view" : "Desktop view"})`
                  }
                  onClick={() => {
                    playUiClick();
                    trackEvent("demo_open", {
                      location: "home_instrument_screen",
                      slug: project.slug,
                      device: deviceView,
                    });
                  }}
                >
                  <div className="studio-theatre__screen-canvas">
                    <DeferredCanvas
                      fallback={
                        <img
                          src={activeImageSrc}
                          width={deviceView === "mobile" ? 780 : 1600}
                          height={deviceView === "mobile" ? 1300 : 1000}
                          alt=""
                          fetchPriority="low"
                          className="block h-full w-full object-cover object-top"
                        />
                      }
                    >
                      <ProjectShaderPlane
                        imageSrc={activeImageSrc}
                        title=""
                        isHovered={stageHovered}
                        accentColor={sample.accent}
                        className="h-full w-full"
                      />
                    </DeferredCanvas>
                  </div>
                </Link>

                {deviceView === "mobile" && (
                  <div className="studio-theatre__mobile-bar" aria-hidden="true">
                    <span />
                  </div>
                )}
              </div>
            </div>

            <span className="studio-theatre__stamp" aria-hidden="true">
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

        <div className="mt-8 border-t border-mint-rim/18 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h3 className="font-onest text-lg font-bold text-[#F6F7F8]">
              {isId ? "Demo lainnya" : "More demos"}
            </h3>
            <Link
              to={routes.portfolio(lang)}
              data-cursor="view"
              onClick={() => {
                playUiClick();
                trackEvent("portfolio_view", { location: "home_featured_all" });
              }}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-mint-glow transition-colors hover:text-white"
            >
              {isId ? `Lihat semua ${portfolioItems.length} proyek & konsep` : `See all ${portfolioItems.length} projects & concepts`}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_DEMOS.map((demo) => (
              <li key={demo.slug}>
                <Link
                  to={routes.demoDetail(lang, demo.slug)}
                  data-cursor="demo"
                  onMouseEnter={() => playUiHover()}
                  onClick={() => {
                    playUiClick();
                    trackEvent("demo_open", { location: "home_more_demos", slug: demo.slug });
                  }}
                  className="flex min-h-[60px] items-center justify-between gap-3 rounded-[2px] border border-mint-rim/25 bg-[#131A22] px-4 py-2.5 transition-colors hover:border-mint-glow"
                >
                  <span className="min-w-0">
                    <span className="block text-xs text-[#94A8B3]">{pick(demo.category, lang)}</span>
                    <span className="block text-sm font-semibold text-[#F6F7F8]">{demo.name}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-mint-glow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

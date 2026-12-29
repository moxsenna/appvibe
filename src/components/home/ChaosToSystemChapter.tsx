import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Workflow,
} from "lucide-react";
import { OwnerSpot, type OwnerSpotProps } from "@/components/character/OwnerSpot";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { Container } from "@/components/ui/Container";
import type { Localized } from "@/i18n/localized";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import {
  ScrollTrigger,
  ensureMotionPlugins,
  gsap,
  useMotionCapabilities,
} from "@/lib/motion";
import { playUiClick, playUiHover } from "@/lib/sound";
import { buildWhatsAppUrl, getHomeConsultationMessage } from "@/lib/whatsapp";
import { ChaosMobileScene, useChaosMobileScene } from "./ChaosMobileScene";
import "@/styles/studio-hero.css";

type TransformationPhase = "chaos" | "convergence" | "system";

export interface TransformationNodeSpec {
  id: string;
  index: string;
  chaosTag: Localized<string>;
  chaosTitle: Localized<string>;
  chaosDetail: Localized<string>;
  chaosMetric: Localized<string>;
  systemTag: Localized<string>;
  systemTitle: Localized<string>;
  systemDetail: Localized<string>;
  systemStatus: Localized<string>;
  initialOffset: {
    x: number;
    y: number;
    z: number;
    rotateX: number;
    rotateY: number;
    rotateZ: number;
    scale: number;
  };
}

const TRANSFORMATION_NODES: readonly TransformationNodeSpec[] = [
  {
    id: "funnel",
    index: "01",
    chaosTag: { id: "CHAT TERCECER", en: "SCATTERED CHATS" },
    chaosTitle: { id: "Chat Order Tercecer", en: "Scattered Order Chats" },
    chaosDetail: {
      id: "Permintaan klien & detail harga tenggelam di tumpukan chat admin tanpa konteks.",
      en: "Client inquiries & pricing requests buried across unstructured admin chat threads.",
    },
    chaosMetric: { id: "Respon lambat · rawan terlewat", en: "Slow reply · high drop risk" },
    systemTag: { id: "NODE 01 // ACQUISITION", en: "NODE 01 // ACQUISITION" },
    systemTitle: { id: "Website & Funnel", en: "Website & Funnel" },
    systemDetail: {
      id: "Katalog layanan terstruktur, kalkulator estimasi, dan routing inquiry otomatis ke tim.",
      en: "Structured service catalog, scope estimators, and automated qualified lead routing.",
    },
    systemStatus: { id: "TERUKUR · SIAP KONVERSI", en: "TRACKED · CONVERSION READY" },
    initialOffset: { x: -34, y: -18, z: -28, rotateX: 8, rotateY: -9, rotateZ: -5.5, scale: 0.96 },
  },
  {
    id: "crm",
    index: "02",
    chaosTag: { id: "PRESENSI LEMAH", en: "LOW CREDIBILITY" },
    chaosTitle: { id: "Website Kurang Meyakinkan", en: "Unconvincing Web Presence" },
    chaosDetail: {
      id: "Calon klien ragu sebelum tanya harga karena profil & bukti kerja sulit dipahami.",
      en: "Prospects hesitate before asking for a quote when proof & positioning feel scattered.",
    },
    chaosMetric: { id: "Kredibilitas kurang · tanya ulang", en: "Low trust · repetitive Q&A" },
    systemTag: { id: "NODE 02 // PIPELINE", en: "NODE 02 // PIPELINE" },
    systemTitle: { id: "CRM & Pipeline", en: "CRM & Pipeline" },
    systemDetail: {
      id: "Setiap prospek tercatat per tahap penawaran dengan histori kebutuhan & prioritas jelas.",
      en: "Every prospect tracked per deal stage with full context history and follow-up priority.",
    },
    systemStatus: { id: "AKTIF · ZERO LEAD LOST", en: "ACTIVE · ZERO LEAD LOST" },
    initialOffset: { x: 38, y: -14, z: 22, rotateX: -6, rotateY: 10, rotateZ: 6.2, scale: 1.02 },
  },
  {
    id: "erp",
    index: "03",
    chaosTag: { id: "FILE MANUAL #7", en: "SHEET v7 FINAL" },
    chaosTitle: { id: "Spreadsheet Stok #7", en: "Spreadsheet Stok #7" },
    chaosDetail: {
      id: "Rekap stok, margin B2B/B2C, dan HPP produksi diedit manual di banyak versi file.",
      en: "Stock levels, B2B/B2C margins, and production COGS tracked manually across file copies.",
    },
    chaosMetric: { id: "Selisih stok · audit lambat", en: "Stock drift · slow audit" },
    systemTag: { id: "NODE 03 // OPERATIONS", en: "NODE 03 // OPERATIONS" },
    systemTitle: { id: "ERP & Inventory", en: "ERP & Inventory" },
    systemDetail: {
      id: "Bill of Materials, batch QC, margin real-time & rekap pajak otomatis dalam satu konsol.",
      en: "Bills of Materials, batch QC, real-time margins & automated tax exports in one console.",
    },
    systemStatus: { id: "REAL-TIME · SINGLE SOURCE", en: "REAL-TIME · SINGLE SOURCE" },
    initialOffset: { x: -28, y: 20, z: 18, rotateX: -8, rotateY: -7, rotateZ: 4.8, scale: 1.01 },
  },
  {
    id: "automation",
    index: "04",
    chaosTag: { id: "FOLLOW-UP TERLEWAT", en: "MISSED FOLLOW-UP" },
    chaosTitle: { id: "Follow-up Terlewat", en: "Missed Follow-Ups" },
    chaosDetail: {
      id: "Penawaran berhenti setelah chat pertama karena pengingat jadwal & invoice masih manual.",
      en: "Deals stall after the first chat because reminders, quotes, and invoices stay manual.",
    },
    chaosMetric: { id: "0% otomasi · beban admin", en: "0% automated · admin drag" },
    systemTag: { id: "NODE 04 // WORKER", en: "NODE 04 // WORKER" },
    systemTitle: { id: "WhatsApp Automation", en: "WhatsApp Automation" },
    systemDetail: {
      id: "Notifikasi order, pengingat follow-up terjadwal & eskalasi worker instan ke tim.",
      en: "Instant order alerts, scheduled follow-up reminders & automated team escalation workers.",
    },
    systemStatus: { id: "OTOMATIS · 24/7 WORKER", en: "AUTOMATED · 24/7 WORKER" },
    initialOffset: { x: 32, y: 18, z: -24, rotateX: 7, rotateY: 8, rotateZ: -6.0, scale: 0.95 },
  },
];

function getPhaseLabel(phase: TransformationPhase, isId: boolean): {
  code: string;
  label: string;
} {
  if (phase === "chaos") {
    return {
      code: "PHASE 01 // 00–35%",
      label: isId ? "RAW CHAOS · PROSES TERCECER" : "RAW CHAOS · FRAGMENTED OPS",
    };
  }
  if (phase === "convergence") {
    return {
      code: "PHASE 02 // 35–75%",
      label: isId ? "CONVERGENCE · PENYATUAN ALUR" : "CONVERGENCE · SYSTEM ALIGNMENT",
    };
  }
  return {
    code: "PHASE 03 // 75–100%",
    label: isId ? "APPVIBE ARCHITECTURE · BUSINESS OS" : "APPVIBE ARCHITECTURE · BUSINESS OS",
  };
}

/** Scroll progress at which the fingers snap; the cards start moving at the same point. */
const SNAP_AT = 0.35;
/** Where the four cards sit as seen by the character, in reading order. */
const CARD_GAZE = [[-2.2, 2.2], [2.2, 2.2], [-2.2, 0.7], [2.2, 0.7]] as const;

export function ChaosToSystemChapter() {
  const { lang } = useLang();
  const isId = lang === "id";
  const { scrollTo } = useSmoothScroll();
  const { reducedMotion } = useMotionCapabilities();
  const mobileScene = useChaosMobileScene(reducedMotion);

  const [phase, setPhase] = useState<TransformationPhase>("chaos");
  const [mobileView, setMobileView] = useState<"chaos" | "system">("chaos");

  const pinContainerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const ctaStripRef = useRef<HTMLDivElement>(null);
  const coreHubRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const snappedRef = useRef(false);

  // Bima inspects each problem in turn, raises his hand, and snaps right as the cards start to align.
  const direct = useCallback<OwnerSpotProps["direct"]>(({ since, look, snap }) => {
    const p = scrollRef.current;
    if (p < SNAP_AT - 0.03) snappedRef.current = false;
    else if (p >= SNAP_AT && !snappedRef.current && since > 0) {
      snappedRef.current = true;
      snap();
    }
    if (p < SNAP_AT) {
      const raise = Math.min(1, Math.max(0, (p - SNAP_AT + 0.13) / 0.08));
      const [x, y] = CARD_GAZE[Math.min(3, Math.floor((p / (SNAP_AT - 0.13)) * 4))]!;
      if (raise > 0) look.set(0, 1.7, 2.4);
      else look.set(x, y, 1.7);
      return { raise, worry: 1 - raise, smile: raise * 0.5 };
    }
    // hold the snap for a beat, then hand the gaze back to the visitor's pointer
    if (p < SNAP_AT + 0.27) {
      look.set(0, 1.7, 2.4);
      return { raise: 1, smile: 1 };
    }
    return { smile: 0.6 };
  }, []);

  useLayoutEffect(() => {
    const pinEl = pinContainerRef.current;
    if (!pinEl || reducedMotion) {
      setPhase("system");
      return;
    }

    ensureMotionPlugins();

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-transform-node]"),
          );
          const chaosLayers = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-chaos-layer]"),
          );
          const systemLayers = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-system-layer]"),
          );
          const chaosBorders = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-chaos-border]"),
          );
          const systemBorders = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-system-border]"),
          );
          const circuitPaths = Array.from(
            pinEl.querySelectorAll<SVGPathElement>("[data-circuit-path]"),
          );
          const alignRails = Array.from(
            pinEl.querySelectorAll<SVGElement>("[data-align-rail]"),
          );
          const pulseDots = Array.from(
            pinEl.querySelectorAll<HTMLElement>("[data-node-pulse]"),
          );

          cards.forEach((card, idx) => {
            const spec = TRANSFORMATION_NODES[idx];
            if (!spec) return;
            gsap.set(card, {
              x: spec.initialOffset.x,
              y: spec.initialOffset.y,
              z: spec.initialOffset.z,
              rotateX: spec.initialOffset.rotateX,
              rotateY: spec.initialOffset.rotateY,
              rotateZ: spec.initialOffset.rotateZ,
              scale: spec.initialOffset.scale,
            });
          });

          gsap.set(chaosLayers, {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
          });
          gsap.set(systemLayers, {
            autoAlpha: 0,
            clipPath: "inset(100% 0% 0% 0%)",
          });
          gsap.set(chaosBorders, { opacity: 1 });
          gsap.set(systemBorders, { opacity: 0 });
          gsap.set(circuitPaths, { strokeDashoffset: 100, opacity: 0.25 });
          gsap.set(alignRails, { opacity: 0.22 });
          gsap.set(pulseDots, { scale: 0.6, opacity: 0.55 });

          if (coreHubRef.current) {
            gsap.set(coreHubRef.current, { scale: 0.88, opacity: 1 });
          }
          if (ctaStripRef.current) {
            gsap.set(ctaStripRef.current, { opacity: 1, y: 0 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top 64px",
              end: "+=1400",
              pin: true,
              pinSpacing: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = Math.min(1, Math.max(0, self.progress));
                scrollRef.current = p;
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
                }
                if (percentTextRef.current) {
                  const pct = Math.round(p * 100);
                  percentTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
                }
                const nextPhase: TransformationPhase =
                  p < 0.35 ? "chaos" : p < 0.75 ? "convergence" : "system";
                setPhase((prev) => (prev === nextPhase ? prev : nextPhase));
              },
            },
          });

          // Phase 1 (0 -> 0.35): Subtle tension drift in Raw Chaos while user reads fragments
          cards.forEach((card, idx) => {
            const spec = TRANSFORMATION_NODES[idx];
            if (!spec) return;
            tl.to(
              card,
              {
                x: spec.initialOffset.x * 1.14,
                y: spec.initialOffset.y * 1.12,
                rotateZ: spec.initialOffset.rotateZ * 1.12,
                duration: 0.35,
                ease: "sine.inOut",
              },
              0,
            );
          });

          tl.to(
            alignRails,
            { opacity: 0.45, duration: 0.35, ease: "none" },
            0,
          );

          // Phase 2 (0.35 -> 0.75): Pull fragments inward along glowing mint alignment rails
          tl.to(
            cards,
            {
              x: 0,
              y: 0,
              z: 0,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              scale: 1,
              duration: 0.4,
              stagger: 0.02,
              ease: "power2.inOut",
            },
            0.35,
          );

          tl.to(
            chaosBorders,
            { opacity: 0, duration: 0.14, ease: "power1.out" },
            0.38,
          );
          tl.to(
            systemBorders,
            { opacity: 1, duration: 0.16, ease: "power2.out" },
            0.42,
          );

          // One bottom-up wipe right after the snap: both layers share the same edge, so a card is never blank
          tl.to(
            chaosLayers,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 0.1,
              ease: "none",
            },
            0.37,
          );
          tl.set(chaosLayers, { autoAlpha: 0 }, 0.47);
          tl.set(systemLayers, { autoAlpha: 1 }, 0.37);
          tl.to(
            systemLayers,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.1,
              ease: "none",
            },
            0.37,
          );

          tl.to(
            circuitPaths,
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.38,
              stagger: 0.03,
              ease: "power2.inOut",
            },
            0.36,
          );

          tl.to(
            alignRails,
            { opacity: 0.9, duration: 0.35, ease: "power2.out" },
            0.38,
          );

          if (coreHubRef.current) {
            tl.to(
              coreHubRef.current,
              { scale: 1, opacity: 1, duration: 0.36, ease: "back.out(1.4)" },
              0.4,
            );
          }

          // Phase 3 (0.75 -> 1.00): Unified Business OS locked, pulsing status & demo CTA live
          tl.to(
            pulseDots,
            { scale: 1, opacity: 1, duration: 0.18, stagger: 0.03, ease: "power2.out" },
            0.75,
          );

          // Hold settled unified state through 1.0
          tl.to({}, { duration: 0.06 }, 0.94);

          return () => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = "scaleX(0)";
            }
            if (percentTextRef.current) {
              percentTextRef.current.textContent = "00%";
            }
          };
        },
      );
    }, pinContainerRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 90);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion, lang]);

  const phaseMeta = getPhaseLabel(phase, isId);
  const showMobileSystem = mobileView === "system";
  const mobileActions = (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-mint-rim/20 pt-5">
      <a
        href="#studio-instrument"
        onClick={(e) => {
          e.preventDefault();
          playUiClick();
          scrollTo("#studio-instrument", {
            offset: -64,
            immediate: reducedMotion,
          });
        }}
        className="inline-flex min-h-[44px] items-center gap-2 border border-mint-rim/45 bg-petrol-deep px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-mint-glow transition-colors hover:bg-mint-glow hover:text-obsidian"
      >
        {isId ? "Lihat 5 Demo Live" : "Explore 5 Live Demos"}
        <ArrowDown size={14} aria-hidden="true" />
      </a>

      <a
        href={buildWhatsAppUrl(getHomeConsultationMessage(lang))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          playUiClick();
          trackEvent("cta_whatsapp_click", {
            location: "home_chaos_to_system_mobile",
          });
        }}
        className="inline-flex min-h-[44px] items-center gap-2 bg-mint-glow px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-obsidian"
      >
        <MessageCircle size={14} aria-hidden="true" />
        {isId ? "Konsultasi WhatsApp" : "WhatsApp Consultation"}
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );

  return (
    <section
      id="chaos-to-system"
      data-surface="obsidian"
      className="studio-chaos"
      aria-labelledby="chaos-system-title"
    >
      {/* Desktop Scroll-Scrubbed Pinned Choreography */}
      {!reducedMotion && (
        <div
          ref={pinContainerRef}
          className="studio-chaos__pin-wrap hidden lg:flex"
        >
          <div className="pointer-events-none absolute inset-0 bg-arch-grid" aria-hidden="true" />
          <Container className="studio-chaos__pin-inner">
            <header className="studio-chaos__header">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
                    {isId
                      ? "01 // TRANSFORMASI ARSITEKTUR"
                      : "01 // SYSTEM ARCHITECTURE"}
                  </span>
                  <span
                    className={cn(
                      "studio-chaos__phase-pill",
                      phase === "chaos" && "studio-chaos__phase-pill--chaos",
                      phase === "convergence" && "studio-chaos__phase-pill--sync",
                      phase === "system" && "studio-chaos__phase-pill--system",
                    )}
                  >
                    <span className="studio-chaos__phase-dot" aria-hidden="true" />
                    <span>{phaseMeta.code}</span>
                    <span aria-hidden="true">/</span>
                    <span>{phaseMeta.label}</span>
                  </span>
                </div>

                <h2
                  id="chaos-system-title"
                  className="studio-chaos__title mt-2.5 font-onest text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F7F8]"
                >
                  {isId ? (
                    <>
                      Dari alur manual yang tercecer —{" "}
                      <em className="font-serif-accent italic font-normal text-mint-glow">
                        menjadi satu Business OS.
                      </em>
                    </>
                  ) : (
                    <>
                      From scattered manual workflows —{" "}
                      <em className="font-serif-accent italic font-normal text-mint-glow">
                        into one unified Business OS.
                      </em>
                    </>
                  )}
                </h2>
              </div>

              <div className="studio-chaos__meter" aria-hidden="true">
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#A6BAC4]">CHAOS → SYSTEM</span>
                  <span
                    ref={percentTextRef}
                    className="font-semibold text-mint-glow tabular-nums"
                  >
                    00%
                  </span>
                </div>
                <div className="studio-chaos__meter-track">
                  <div
                    ref={progressBarRef}
                    className="studio-chaos__meter-fill"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            </header>

            <div className="studio-chaos__stage">
              {/* SVG Architectural Laser Circuit Grid */}
              <svg
                className="studio-chaos__circuits"
                viewBox="0 0 1000 440"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="chaosCircuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7FB3BC" />
                    <stop offset="50%" stopColor="#93C4CD" />
                    <stop offset="100%" stopColor="#B8DDE4" />
                  </linearGradient>
                </defs>

                {/* Alignment Crosshair Rails */}
                <line
                  data-align-rail
                  x1="500"
                  y1="14"
                  x2="500"
                  y2="426"
                  stroke="rgba(127, 179, 188, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <line
                  data-align-rail
                  x1="28"
                  y1="220"
                  x2="972"
                  y2="220"
                  stroke="rgba(127, 179, 188, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <rect
                  data-align-rail
                  x="16"
                  y="14"
                  width="968"
                  height="412"
                  fill="none"
                  stroke="rgba(127, 179, 188, 0.16)"
                  strokeWidth="1"
                />

                {/* 4 Circuit Bus Lines Connecting Modules to Center Hub */}
                <path
                  data-circuit-path
                  d="M 245 108 L 430 108 L 500 178 L 500 220"
                  fill="none"
                  stroke="url(#chaosCircuitGrad)"
                  strokeWidth="1.75"
                  pathLength={100}
                  strokeDasharray="100"
                />
                <path
                  data-circuit-path
                  d="M 755 108 L 570 108 L 500 178 L 500 220"
                  fill="none"
                  stroke="url(#chaosCircuitGrad)"
                  strokeWidth="1.75"
                  pathLength={100}
                  strokeDasharray="100"
                />
                <path
                  data-circuit-path
                  d="M 245 332 L 430 332 L 500 262 L 500 220"
                  fill="none"
                  stroke="url(#chaosCircuitGrad)"
                  strokeWidth="1.75"
                  pathLength={100}
                  strokeDasharray="100"
                />
                <path
                  data-circuit-path
                  d="M 755 332 L 570 332 L 500 262 L 500 220"
                  fill="none"
                  stroke="url(#chaosCircuitGrad)"
                  strokeWidth="1.75"
                  pathLength={100}
                  strokeDasharray="100"
                />
              </svg>

              {/* Central APPVIBE OS Core Node */}
              <div
                ref={coreHubRef}
                className="studio-chaos__core-hub"
                aria-hidden="true"
              >
                <span>APPVIBE OS</span>
              </div>
              <OwnerSpot className="studio-chaos__owner" still="/images/about/owner-snap.webp" direct={direct} />

              {/* 4 Spatial 3D Modules */}
              <div className="studio-chaos__grid">
                {TRANSFORMATION_NODES.map((node) => (
                  <article
                    key={node.id}
                    data-transform-node
                    className="studio-chaos__card"
                  >
                    <span
                      data-chaos-border
                      className="studio-chaos__card-border studio-chaos__card-border--chaos"
                      aria-hidden="true"
                    />
                    <span
                      data-system-border
                      className="studio-chaos__card-border studio-chaos__card-border--system"
                      aria-hidden="true"
                    />

                    {/* Registration Corner Marks */}
                    <span className="studio-chaos__corner studio-chaos__corner--tl" aria-hidden="true" />
                    <span className="studio-chaos__corner studio-chaos__corner--br" aria-hidden="true" />

                    <div className="studio-chaos__card-stack">
                      {/* RAW CHAOS LAYER */}
                      <div data-chaos-layer className="studio-chaos__card-layer">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 border border-amber-400/45 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-amber-200">
                            <AlertTriangle size={11} aria-hidden="true" />
                            {pick(node.chaosTag, lang)}
                          </span>
                          <span className="font-mono text-[10px] text-rose-300 tabular-nums">
                            ERR // {node.index}
                          </span>
                        </div>

                        <h3 className="mt-3 font-onest text-xl font-bold tracking-[-0.02em] text-[#F6F7F8]">
                          {pick(node.chaosTitle, lang)}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#CBD5DC]">
                          {pick(node.chaosDetail, lang)}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-amber-400/20 pt-2.5 font-mono text-[10px] uppercase tracking-[0.09em] text-amber-200">
                          <span>{pick(node.chaosMetric, lang)}</span>
                          <span className="text-rose-300">FRAGMENTED</span>
                        </div>
                      </div>

                      {/* APPVIBE SYSTEM ARCHITECTURE LAYER */}
                      <div data-system-layer className="studio-chaos__card-layer">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 border border-mint-rim/50 bg-mint-rim/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em] text-[#B8DDE4]">
                            <CheckCircle2 size={11} aria-hidden="true" />
                            {pick(node.systemTag, lang)}
                          </span>
                          <span
                            data-node-pulse
                            className="h-2 w-2 rounded-full bg-mint-glow shadow-[0_0_12px_#93C4CD]"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-3 font-onest text-xl font-bold tracking-[-0.02em] text-[#F6F7F8]">
                          {pick(node.systemTitle, lang)}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#CBD5DC]">
                          {pick(node.systemDetail, lang)}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-mint-rim/25 pt-2.5 font-mono text-[10px] uppercase tracking-[0.09em] text-mint-glow">
                          <span>{pick(node.systemStatus, lang)}</span>
                          <span className="text-[#B8DDE4]">CONNECTED</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div ref={ctaStripRef} className="studio-chaos__footer">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.11em] text-[#A6BAC4]">
                <Workflow size={15} className="text-mint-rim" aria-hidden="true" />
                <span>
                  {isId
                    ? "4 Modul Terintegrasi · Kepemilikan Kode 100% · Siap Uji Coba"
                    : "4 Integrated Modules · 100% Code Ownership · Ready to Test"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#studio-instrument"
                  data-cursor="explore"
                  onClick={(e) => {
                    e.preventDefault();
                    playUiClick();
                    scrollTo("#studio-instrument", { offset: -64 });
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-mint-rim/45 bg-petrol-deep px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-mint-glow transition-colors hover:border-mint-glow hover:bg-mint-glow hover:text-obsidian"
                >
                  <Layers size={14} aria-hidden="true" />
                  {isId ? "Uji Coba 5 Demo Live" : "Test 5 Live Demos"}
                  <ArrowDown size={13} aria-hidden="true" />
                </a>

                <MagneticButton strength={0.22}>
                  <a
                    href={buildWhatsAppUrl(getHomeConsultationMessage(lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="cta"
                    onClick={() =>
                      trackEvent("cta_whatsapp_click", {
                        location: "home_chaos_to_system",
                      })
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 bg-mint-glow px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-obsidian transition-colors hover:bg-white"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    {isId ? "Rapikan Alur Bisnis" : "Architect Your System"}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </Container>
        </div>
      )}

      {/* Phones and tablets: sticky scene scrubbed by scroll */}
      {mobileScene && (
        <>
          <ChaosMobileScene nodes={TRANSFORMATION_NODES} />
          <Container className="relative z-10 pb-10 lg:hidden">{mobileActions}</Container>
        </>
      )}

      {/* Reduced motion and very short screens: 2-tab switch */}
      {!mobileScene && (
        <div className={cn("studio-chaos__fallback", !reducedMotion && "lg:hidden")}>
        <div className="pointer-events-none absolute inset-0 bg-arch-grid" aria-hidden="true" />
        <Container className="relative z-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
                {isId
                  ? "01 // TRANSFORMASI ARSITEKTUR"
                  : "01 // SYSTEM ARCHITECTURE"}
              </p>
              <h2
                id={reducedMotion ? "chaos-system-title" : undefined}
                className="studio-chaos__title mt-2 font-onest text-[clamp(1.7rem,4.5vw,2.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F6F7F8]"
              >
                {isId ? (
                  <>
                    Dari alur manual yang tercecer —{" "}
                    <em className="font-serif-accent italic font-normal text-mint-glow">
                      menjadi satu Business OS.
                    </em>
                  </>
                ) : (
                  <>
                    From scattered manual workflows —{" "}
                    <em className="font-serif-accent italic font-normal text-mint-glow">
                      into one unified Business OS.
                    </em>
                  </>
                )}
              </h2>
            </div>

            <div className="flex flex-col">
            <div className="relative -mb-2 h-48 md:h-52" aria-hidden="true">
              {(["worry", "snap"] as const).map((pose) => (
                <img
                  key={pose}
                  src={`/images/about/owner-${pose}.webp`}
                  alt=""
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-contain transition-opacity duration-200 motion-reduce:transition-none",
                    (pose === "snap") !== showMobileSystem && "opacity-0",
                  )}
                />
              ))}
            </div>
            <div
              className="studio-chaos__tab-switch"
              role="tablist"
              aria-label={
                isId
                  ? "Bandingkan kondisi sebelum dan sesudah sistem AppVibe"
                  : "Compare before and after AppVibe system"
              }
            >
              <button
                type="button"
                role="tab"
                aria-selected={!showMobileSystem}
                onMouseEnter={() => playUiHover()}
                onClick={() => {
                  playUiClick();
                  setMobileView("chaos");
                }}
              >
                {isId ? "Sebelum: Manual" : "Before: Manual"}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showMobileSystem}
                onMouseEnter={() => playUiHover()}
                onClick={() => {
                  playUiClick();
                  setMobileView("system");
                }}
              >
                {isId ? "Sesudah: Sistem AppVibe" : "After: AppVibe System"}
              </button>
            </div>
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            role="tabpanel"
          >
            {TRANSFORMATION_NODES.map((node) => (
              <article
                key={node.id}
                className={cn(
                  "studio-chaos__fallback-card",
                  showMobileSystem
                    ? "studio-chaos__fallback-card--system"
                    : "studio-chaos__fallback-card--chaos",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.11em]",
                      showMobileSystem
                        ? "border-mint-rim/50 bg-mint-rim/15 text-[#B8DDE4]"
                        : "border-amber-400/45 bg-amber-500/15 text-amber-200",
                    )}
                  >
                    {showMobileSystem ? (
                      <CheckCircle2 size={11} aria-hidden="true" />
                    ) : (
                      <AlertTriangle size={11} aria-hidden="true" />
                    )}
                    {pick(
                      showMobileSystem ? node.systemTag : node.chaosTag,
                      lang,
                    )}
                  </span>

                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums",
                      showMobileSystem
                        ? "text-mint-glow"
                        : "text-rose-300",
                    )}
                  >
                    {showMobileSystem ? `NODE // ${node.index}` : `ERR // ${node.index}`}
                  </span>
                </div>

                <h3 className="mt-3 font-onest text-lg font-bold tracking-[-0.02em] text-[#F6F7F8]">
                  {pick(
                    showMobileSystem ? node.systemTitle : node.chaosTitle,
                    lang,
                  )}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5DC]">
                  {pick(
                    showMobileSystem ? node.systemDetail : node.chaosDetail,
                    lang,
                  )}
                </p>

                <div
                  className={cn(
                    "mt-4 flex items-center justify-between border-t pt-2.5 font-mono text-[10px] uppercase tracking-[0.09em]",
                    showMobileSystem
                      ? "border-mint-rim/25 text-mint-glow"
                      : "border-amber-400/20 text-amber-200",
                  )}
                >
                  <span>
                    {pick(
                      showMobileSystem ? node.systemStatus : node.chaosMetric,
                      lang,
                    )}
                  </span>
                  <span className={showMobileSystem ? "text-[#B8DDE4]" : "text-rose-300"}>
                    {showMobileSystem ? "SYNCED" : "MANUAL"}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {mobileActions}
        </Container>
      </div>
      )}
    </section>
  );
}

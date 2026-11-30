import { useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SmoothScrollContext } from "@/components/motion/SmoothScrollProvider";
import { useBlueprintMode } from "@/lib/motion";

const SECTION_LABEL_ALIASES: Record<string, string> = {
  "studio-title": "HERO",
  "chaos-to-system": "CHAOS-TO-SYSTEM",
  "studio-instrument": "DEMO-THEATRE",
  karya: "SELECTED-WORK",
  proses: "PROCESS",
  faq: "FAQ",
  "main-content": "MAIN",
  "form-kontak": "CONTACT-FORM",
  "demo-list": "DEMO-ARCHIVE",
  "industri-list": "INDUSTRIES",
  "layanan-detail": "CAPABILITIES",
};

function formatSectionTag(raw: string): string {
  const clean = raw.trim().toLowerCase();
  if (clean in SECTION_LABEL_ALIASES) {
    return SECTION_LABEL_ALIASES[clean];
  }
  return clean.replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "").toUpperCase() || "STAGE";
}

function detectActiveSectionTag(): string {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return "HERO";
  }

  const probeY = window.innerHeight * 0.36;
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>(
      "main section[id], main section[aria-labelledby], main [data-section], footer",
    ),
  );

  if (candidates.length === 0) {
    return "STAGE";
  }

  let matched: HTMLElement | null = null;
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.height < 20) continue;

    if (rect.top <= probeY && rect.bottom >= probeY) {
      matched = el;
      break;
    }

    const dist = Math.abs(rect.top - probeY);
    if (dist < closestDistance) {
      closestDistance = dist;
      matched = el;
    }
  }

  if (!matched) return "STAGE";
  if (matched.tagName.toLowerCase() === "footer") return "FOOTER";

  const rawTag =
    matched.getAttribute("data-section") ??
    matched.getAttribute("id") ??
    matched.getAttribute("aria-labelledby") ??
    "STAGE";

  return formatSectionTag(rawTag);
}

/**
 * Live architectural blueprint & telemetry HUD overlay activated when
 * `<html data-blueprint="true">` is toggled via `[GRID]` in the Navbar.
 * Pure `pointer-events-none` diagnostic layer aligned to `Container` grid metrics.
 */
export function BlueprintOverlay() {
  const [active] = useBlueprintMode();
  const [attrActive, setAttrActive] = useState(active);
  const scrollCtx = useContext(SmoothScrollContext);
  const location = useLocation();

  const progressElRef = useRef<HTMLSpanElement>(null);
  const velocityElRef = useRef<HTMLSpanElement>(null);
  const sectionElRef = useRef<HTMLSpanElement>(null);
  const viewportElRef = useRef<HTMLSpanElement>(null);

  const isVisible = active || attrActive;

  useEffect(() => {
    if (typeof document === "undefined") return;

    const checkAttr = () => {
      const next = document.documentElement.getAttribute("data-blueprint") === "true";
      setAttrActive(next);
    };

    checkAttr();

    const observer = new MutationObserver(checkAttr);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-blueprint"],
    });

    return () => observer.disconnect();
  }, [setAttrActive]);

  useEffect(() => {
    if (!isVisible || typeof window === "undefined") return;

    let rafId: number | null = null;
    let lastSection = "";

    const updateTelemetry = () => {
      rafId = null;
      const rootStyle = document.documentElement.style;

      const cssProgress = Number(rootStyle.getPropertyValue("--scroll-progress"));
      let progress = Number.isFinite(cssProgress) ? cssProgress : 0;
      if (progress === 0 && window.scrollY > 0) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }

      if (progressElRef.current) {
        const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
        progressElRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
      }

      const cssVelocity = Number(rootStyle.getPropertyValue("--scroll-velocity"));
      const rawVelocity = Number.isFinite(cssVelocity)
        ? cssVelocity
        : (scrollCtx?.velocity ?? 0);
      if (velocityElRef.current) {
        const sign = rawVelocity > 0.05 ? "+" : rawVelocity < -0.05 ? "-" : " ";
        const mag = Math.min(99.9, Math.abs(rawVelocity)).toFixed(1).padStart(4, "0");
        velocityElRef.current.textContent = `${sign}${mag}`;
      }

      if (sectionElRef.current) {
        const nextSection = detectActiveSectionTag();
        if (nextSection !== lastSection) {
          lastSection = nextSection;
          sectionElRef.current.textContent = nextSection;
        }
      }

      if (viewportElRef.current) {
        const w = window.innerWidth;
        const bp = w >= 1280 ? "XL" : w >= 1024 ? "LG" : w >= 768 ? "MD" : "SM";
        viewportElRef.current.textContent = `${w}PX·${bp}`;
      }
    };

    const scheduleTelemetry = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateTelemetry);
    };

    updateTelemetry();

    const unsubLenis = scrollCtx?.lenis?.on("scroll", scheduleTelemetry);
    window.addEventListener("scroll", scheduleTelemetry, { passive: true });
    window.addEventListener("resize", scheduleTelemetry, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (typeof unsubLenis === "function") unsubLenis();
      window.removeEventListener("scroll", scheduleTelemetry);
      window.removeEventListener("resize", scheduleTelemetry);
    };
  }, [isVisible, scrollCtx, location.pathname]);

  if (!isVisible) return null;

  return (
    <>
      {/* 12-Column Architectural Vertical Guides & Corner Crop Marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45] select-none overflow-hidden"
      >
        <div className="mx-auto grid h-full w-full max-w-[1360px] grid-cols-4 gap-4 px-5 sm:px-6 md:grid-cols-8 lg:px-8 xl:grid-cols-12 min-[1440px]:px-[52px]">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className={
                idx >= 8
                  ? "hidden h-full border-x border-[#4B7F88]/18 shadow-[inset_1px_0_0_rgba(127,179,188,0.1),inset_-1px_0_0_rgba(127,179,188,0.1)] xl:block"
                  : idx >= 4
                    ? "hidden h-full border-x border-[#4B7F88]/18 shadow-[inset_1px_0_0_rgba(127,179,188,0.1),inset_-1px_0_0_rgba(127,179,188,0.1)] md:block"
                    : "h-full border-x border-[#4B7F88]/18 shadow-[inset_1px_0_0_rgba(127,179,188,0.1),inset_-1px_0_0_rgba(127,179,188,0.1)]"
              }
            />
          ))}
        </div>

        {/* Center horizontal datum & ruler ticks */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-mint-rim/25 via-transparent to-mint-rim/25" />
        <div className="absolute left-1/2 top-16 bottom-0 w-px bg-gradient-to-b from-mint-rim/15 via-transparent to-mint-rim/15" />

        {/* Corner crop marks (clear of sticky 64px navbar) */}
        <span className="absolute left-4 top-[4.75rem] h-4 w-4 border-l-2 border-t-2 border-mint-rim/65" />
        <span className="absolute right-4 top-[4.75rem] h-4 w-4 border-r-2 border-t-2 border-mint-rim/65" />
        <span className="absolute bottom-16 left-4 h-4 w-4 border-b-2 border-l-2 border-mint-rim/65 md:bottom-4" />
        <span className="absolute bottom-16 right-4 h-4 w-4 border-b-2 border-r-2 border-mint-rim/65 md:bottom-4" />
      </div>

      {/* Non-blocking Live Telemetry HUD */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[4.5rem] left-4 z-[55] flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[3px] border border-mint-rim/40 bg-obsidian/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-mint-glow shadow-[0_14px_34px_-12px_rgba(13,17,22,0.88)] backdrop-blur-md select-none md:bottom-5 md:left-6"
      >
        <span className="inline-flex items-center gap-1.5 text-mint-rim">
          <span className="h-1.5 w-1.5 rounded-full bg-mint-rim shadow-[0_0_8px_rgba(127,179,188,0.9)]" />
          GRID.HUD
        </span>
        <span className="text-white/25">|</span>
        <span>
          SCR <strong ref={progressElRef} className="font-medium tabular-nums text-[#F6F7F8]">000%</strong>
        </span>
        <span className="text-white/25">|</span>
        <span>
          VEL <strong ref={velocityElRef} className="font-medium tabular-nums text-[#F6F7F8]"> 00.0</strong>
        </span>
        <span className="text-white/25">|</span>
        <span>
          SEC // <strong ref={sectionElRef} className="font-medium text-mint-glow">HERO</strong>
        </span>
        <span className="hidden text-white/25 sm:inline">|</span>
        <span ref={viewportElRef} className="hidden text-[#94A8B3] sm:inline">
          1440PX·XL
        </span>
      </aside>
    </>
  );
}

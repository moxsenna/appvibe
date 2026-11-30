import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/cn";
import {
  gsap,
  prefersReducedMotion,
  useMotionCapabilities,
} from "@/lib/motion";

const INTRO_SESSION_KEY = "appvibe_intro_curtain_seen_v1";

function isStandaloneDemoPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized.startsWith("/demo/") || normalized.startsWith("/en/demos/");
}

function readIntroSeen(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function writeIntroSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // Ignore storage restrictions.
  }
}

export type IntroCurtainProps = {
  disabled?: boolean;
  className?: string;
  onComplete?: () => void;
};

/**
 * Snappy (~740ms) first-visit geometric opening curtain.
 * Keyed in `sessionStorage` so route switches and revisits stay instant,
 * and bypassed immediately on `prefers-reduced-motion` or standalone demo routes.
 */
export function IntroCurtain({
  disabled = false,
  className,
  onComplete,
}: IntroCurtainProps) {
  const location = useLocation();
  const { reducedMotion } = useMotionCapabilities();

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (disabled || typeof window === "undefined") return false;
    if (prefersReducedMotion()) return false;
    if (isStandaloneDemoPath(window.location.pathname)) return false;
    return !readIntroSeen();
  });

  const curtainRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!isVisible) return;
    if (disabled || reducedMotion || isStandaloneDemoPath(location.pathname)) {
      writeIntroSeen();
      setIsVisible(false);
      onCompleteRef.current?.();
    }
  }, [disabled, reducedMotion, location.pathname, isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const curtainEl = curtainRef.current;
    const counterEl = counterRef.current;
    const barEl = barRef.current;
    const markEl = markRef.current;
    if (!curtainEl || !counterEl || !barEl) {
      setIsVisible(false);
      return;
    }

    writeIntroSeen();

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setIsVisible(false);
      onCompleteRef.current?.();
    };

    const proxy = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      if (markEl) {
        gsap.fromTo(
          markEl,
          { opacity: 0.35, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
        );
      }

      tl.to(
        proxy,
        {
          value: 100,
          duration: 0.42,
          ease: "power2.out",
          onUpdate: () => {
            const pct = Math.min(100, Math.round(proxy.value));
            counterEl.textContent = String(pct).padStart(2, "0");
          },
        },
        0,
      )
        .fromTo(
          barEl,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.42, ease: "power2.out" },
          0,
        )
        .to(
          curtainEl,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.32,
            ease: "power4.inOut",
          },
          0.42,
        );
    }, curtainRef);

    // Hard ceiling safety bailout so tab throttling never leaves the curtain mounted.
    const safetyTimer = window.setTimeout(finish, 860);

    const handleQuickDismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finish();
      }
    };
    window.addEventListener("keydown", handleQuickDismiss);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener("keydown", handleQuickDismiss);
      ctx.revert();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className={cn(
        "pointer-events-none fixed inset-0 z-[120] flex flex-col justify-between bg-obsidian bg-arch-grid px-6 py-7 text-[#F6F7F8] select-none sm:px-10 sm:py-9",
        "border-b border-mint-rim/60 shadow-[0_18px_50px_rgba(13,17,22,0.92)]",
        className,
      )}
    >
      {/* Top calibration rail */}
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-mint-glow/85">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-mint-rim shadow-[0_0_8px_rgba(127,179,188,0.85)]" />
          [APPVIBE.STUDIO // BOOT]
        </span>
        <span className="hidden text-[#A6BAC4] sm:inline">
          ID · EN // ARCHITECTURE
        </span>
      </div>

      {/* Center geometric mark + brand lockup */}
      <div
        ref={markRef}
        className="mx-auto flex flex-col items-center gap-4 text-center"
      >
        <div className="relative flex h-16 w-16 items-center justify-center border border-mint-rim/35 bg-petrol-deep/80">
          <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 border-l border-t border-mint-glow" />
          <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 border-r border-t border-mint-glow" />
          <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 border-b border-l border-mint-glow" />
          <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 border-b border-r border-mint-glow" />
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 text-mint-glow"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeOpacity="0.85"
            />
            <polygon
              points="18,9 25,21 11,21"
              stroke="#7FB3BC"
              strokeWidth="1.4"
            />
            <line
              x1="18"
              y1="3"
              x2="18"
              y2="33"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.35"
            />
          </svg>
        </div>

        <div className="space-y-1">
          <div className="font-onest text-xl font-bold tracking-[-0.03em] text-[#F6F7F8] sm:text-2xl">
            APPVIBE{" "}
            <span className="font-mono text-sm font-medium tracking-[0.22em] text-mint-glow sm:text-base">
              STUDIO
            </span>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6BAC4]">
            WEBSITES · CUSTOM ERP · CRM
          </p>
        </div>
      </div>

      {/* Bottom progress hairline & tabular percentage readout */}
      <div className="space-y-3">
        <div className="flex items-end justify-between font-mono">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#A6BAC4]">
            INITIALIZING STAGE
          </span>
          <div className="flex items-baseline gap-1 text-mint-glow">
            <span
              ref={counterRef}
              className="text-3xl font-medium leading-none tracking-tight tabular-nums sm:text-4xl"
            >
              00
            </span>
            <span className="text-xs text-mint-rim">%</span>
          </div>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/10">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-mint-rim via-mint-glow to-mint-rim will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}

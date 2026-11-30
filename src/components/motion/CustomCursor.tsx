import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { gsap, useMotionCapabilities } from "@/lib/motion";

export type CursorVariant =
  | "demo"
  | "view"
  | "cta"
  | "explore"
  | "drag"
  | "drag-3d";

export type CustomCursorProps = {
  className?: string;
  disabled?: boolean;
};

const CURSOR_LABELS: Record<CursorVariant, string> = {
  demo: "OPEN DEMO ↗",
  view: "CASE STUDY →",
  cta: "CHAT ↗",
  explore: "EXPLORE",
  drag: "DRAG",
  "drag-3d": "DRAG 3D ↻",
};

function resolveCursorState(target: EventTarget | null): {
  label: string | null;
  kind: string | null;
  hidden: boolean;
  interactive: boolean;
} {
  if (!(target instanceof Element)) {
    return { label: null, kind: null, hidden: false, interactive: false };
  }

  const cursorEl = target.closest<HTMLElement>("[data-cursor]");
  if (cursorEl) {
    const kind = (cursorEl.getAttribute("data-cursor") ?? "").trim();
    if (kind === "hidden" || kind === "none") {
      return { label: null, kind, hidden: true, interactive: false };
    }
    const customLabel = cursorEl.getAttribute("data-cursor-label")?.trim();
    if (customLabel) {
      return {
        label: customLabel,
        kind: kind || null,
        hidden: false,
        interactive: true,
      };
    }
    if (kind === "default") {
      return { label: null, kind: "default", hidden: false, interactive: true };
    }
    const mapped =
      kind in CURSOR_LABELS
        ? CURSOR_LABELS[kind as CursorVariant]
        : kind
          ? kind.toUpperCase()
          : null;
    return {
      label: mapped,
      kind: kind || null,
      hidden: false,
      interactive: true,
    };
  }

  const interactive = Boolean(
    target.closest(
      'a, button, [role="button"], input, select, textarea, summary',
    ),
  );
  return { label: null, kind: null, hidden: false, interactive };
}

/**
 * Desktop-only dual-ring spring physics cursor reticle with trailing inertia halo.
 * Morphs into sharp contextual architectural pill badges on `[data-cursor]` targets
 * (`drag-3d`, `demo`, `view`, `cta`, `explore`) with `data-cursor-label` override.
 * Automatically disabled on touch/coarse pointers and `prefers-reduced-motion`.
 */
export function CustomCursor({ className, disabled = false }: CustomCursorProps) {
  const { canUseCustomCursor } = useMotionCapabilities();
  const isActive = canUseCustomCursor && !disabled;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  const [label, setLabel] = useState<string | null>(null);
  const [cursorKind, setCursorKind] = useState<string | null>(null);

  const visibleRef = useRef(false);
  const labelRef = useRef<string | null>(null);
  const kindRef = useRef<string | null>(null);
  const hiddenRef = useRef(false);
  const interactiveRef = useRef(false);
  const pressedRef = useRef(false);

  useEffect(() => {
    if (!isActive || typeof window === "undefined") {
      labelRef.current = null;
      kindRef.current = null;
      setLabel(null);
      setCursorKind(null);
      return;
    }

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const trailEl = trailRef.current;
    if (!dotEl || !ringEl || !trailEl) return;

    const pointer = { x: -200, y: -200 };
    const dotPos = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200, vx: 0, vy: 0 };
    const trailPos = { x: -200, y: -200, vx: 0, vy: 0 };
    let lastTickMs = performance.now();

    const ctx = gsap.context(() => {
      gsap.set([dotEl, ringEl, trailEl], {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 1,
      });

      const dotSetX = gsap.quickSetter(dotEl, "x", "px");
      const dotSetY = gsap.quickSetter(dotEl, "y", "px");
      const ringSetX = gsap.quickSetter(ringEl, "x", "px");
      const ringSetY = gsap.quickSetter(ringEl, "y", "px");
      const trailSetX = gsap.quickSetter(trailEl, "x", "px");
      const trailSetY = gsap.quickSetter(trailEl, "y", "px");
      const trailSetScale = gsap.quickSetter(trailEl, "scale");

      const updateVisibility = () => {
        if (!visibleRef.current || hiddenRef.current) {
          gsap.to([dotEl, ringEl, trailEl], {
            opacity: 0,
            duration: 0.16,
            overwrite: "auto",
          });
          return;
        }

        const hasLabel = Boolean(labelRef.current);
        const isPressed = pressedRef.current;
        const targetRingScale = hasLabel
          ? isPressed
            ? 0.94
            : 1
          : isPressed
            ? 0.84
            : interactiveRef.current
              ? 1.26
              : 1;

        gsap.to(dotEl, {
          opacity: hasLabel ? 0 : 1,
          scale: hasLabel ? 0.35 : isPressed ? 1.3 : 1,
          duration: 0.16,
          overwrite: "auto",
        });

        gsap.to(ringEl, {
          opacity: 1,
          scale: targetRingScale,
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });

        gsap.to(trailEl, {
          opacity: hasLabel ? 0.22 : interactiveRef.current ? 0.65 : 0.45,
          duration: 0.22,
          overwrite: "auto",
        });
      };

      const onTick = () => {
        const now = performance.now();
        const dt = Math.min(0.032, Math.max(0.004, (now - lastTickMs) / 1000));
        lastTickMs = now;

        if (!visibleRef.current) return;

        // Core dot: snappy follow
        const dotAlpha = 1 - Math.exp(-28 * dt);
        dotPos.x += (pointer.x - dotPos.x) * dotAlpha;
        dotPos.y += (pointer.y - dotPos.y) * dotAlpha;

        // Primary reticle: crisp spring physics
        const ringStiffness = 280;
        const ringDamping = 24;
        const rAx = (pointer.x - ringPos.x) * ringStiffness - ringPos.vx * ringDamping;
        const rAy = (pointer.y - ringPos.y) * ringStiffness - ringPos.vy * ringDamping;
        ringPos.vx += rAx * dt;
        ringPos.vy += rAy * dt;
        ringPos.x += ringPos.vx * dt;
        ringPos.y += ringPos.vy * dt;

        // Trailing outer ring: heavier trailing inertia + subtle speed expansion
        const trailStiffness = 135;
        const trailDamping = 17.5;
        const tAx = (pointer.x - trailPos.x) * trailStiffness - trailPos.vx * trailDamping;
        const tAy = (pointer.y - trailPos.y) * trailStiffness - trailPos.vy * trailDamping;
        trailPos.vx += tAx * dt;
        trailPos.vy += tAy * dt;
        trailPos.x += trailPos.vx * dt;
        trailPos.y += trailPos.vy * dt;

        const speed = Math.hypot(trailPos.vx, trailPos.vy);
        const inertiaScale = labelRef.current
          ? 1.32
          : Math.min(1.42, 1 + speed * 0.00038 + (interactiveRef.current ? 0.14 : 0));

        dotSetX(dotPos.x);
        dotSetY(dotPos.y);
        ringSetX(ringPos.x);
        ringSetY(ringPos.y);
        trailSetX(trailPos.x);
        trailSetY(trailPos.y);
        trailSetScale(inertiaScale);
      };

      gsap.ticker.add(onTick);

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          if (visibleRef.current) {
            visibleRef.current = false;
            updateVisibility();
          }
          return;
        }

        const { clientX, clientY, target } = event;
        pointer.x = clientX;
        pointer.y = clientY;

        const wasHidden = !visibleRef.current;
        if (wasHidden) {
          visibleRef.current = true;
          dotPos.x = clientX;
          dotPos.y = clientY;
          ringPos.x = clientX;
          ringPos.y = clientY;
          ringPos.vx = 0;
          ringPos.vy = 0;
          trailPos.x = clientX;
          trailPos.y = clientY;
          trailPos.vx = 0;
          trailPos.vy = 0;
          dotSetX(clientX);
          dotSetY(clientY);
          ringSetX(clientX);
          ringSetY(clientY);
          trailSetX(clientX);
          trailSetY(clientY);
        }

        const state = resolveCursorState(target);
        const prevHidden = hiddenRef.current;
        const prevInteractive = interactiveRef.current;
        const prevLabel = labelRef.current;

        hiddenRef.current = state.hidden;
        interactiveRef.current = state.interactive;

        if (state.label !== labelRef.current) {
          labelRef.current = state.label;
          setLabel(state.label);
        }

        if (state.kind !== kindRef.current) {
          kindRef.current = state.kind;
          setCursorKind(state.kind);
        }

        if (
          wasHidden ||
          prevHidden !== state.hidden ||
          prevInteractive !== state.interactive ||
          prevLabel !== state.label
        ) {
          updateVisibility();
        }
      };

      const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        pressedRef.current = true;
        if (visibleRef.current) updateVisibility();
      };

      const onPointerUp = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        pressedRef.current = false;
        if (visibleRef.current) updateVisibility();
      };

      const hideCursor = () => {
        visibleRef.current = false;
        pressedRef.current = false;
        updateVisibility();
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerdown", onPointerDown, { passive: true });
      window.addEventListener("pointerup", onPointerUp, { passive: true });
      document.addEventListener("mouseleave", hideCursor);
      window.addEventListener("blur", hideCursor);

      return () => {
        gsap.ticker.remove(onTick);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        document.removeEventListener("mouseleave", hideCursor);
        window.removeEventListener("blur", hideCursor);
      };
    });

    return () => {
      ctx.revert();
    };
  }, [isActive]);

  if (!isActive) return null;

  const isSpatialBadge = cursorKind === "drag-3d" || cursorKind === "demo";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[999] select-none",
        className,
      )}
    >
      {/* Trailing inertia outer halo */}
      <div
        ref={trailRef}
        className="fixed left-0 top-0 h-[48px] w-[48px] rounded-full border border-mint-rim/35 will-change-transform"
      />

      {/* Primary spring reticle / sharp contextual pill badge */}
      <div
        ref={ringRef}
        className={cn(
          "fixed left-0 top-0 flex items-center justify-center border will-change-transform",
          "transition-[padding,background-color,border-color,border-radius,box-shadow] duration-200",
          label
            ? "min-h-[28px] gap-1.5 rounded-[3px] border-mint-rim/85 bg-obsidian/95 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-mint-glow shadow-[0_12px_30px_-8px_rgba(13,17,22,0.88)] backdrop-blur-md whitespace-nowrap"
            : "h-[34px] w-[34px] rounded-full border-mint-rim/75 bg-obsidian/10 shadow-[0_0_0_1px_rgba(31,63,71,0.28)]",
        )}
      >
        {label ? (
          <>
            {isSpatialBadge ? (
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint-rim shadow-[0_0_8px_rgba(127,179,188,0.9)]" />
            ) : null}
            <span>{label}</span>
          </>
        ) : null}
      </div>

      {/* Snappy core dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[7px] w-[7px] rounded-full bg-mint-glow shadow-[0_0_12px_rgba(147,196,205,0.65)] ring-1 ring-petrol/50 will-change-transform"
      />
    </div>
  );
}

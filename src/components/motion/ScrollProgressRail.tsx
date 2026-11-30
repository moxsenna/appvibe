import { useContext, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { SmoothScrollContext } from "@/components/motion/SmoothScrollProvider";

export type ScrollProgressRailPosition = "top" | "bottom" | "left" | "right";

export type ScrollProgressRailProps = {
  position?: ScrollProgressRailPosition;
  fixed?: boolean;
  className?: string;
  barClassName?: string;
};

const CONTAINER_POSITION_CLASSES: Record<ScrollProgressRailPosition, string> = {
  top: "inset-x-0 top-0 h-[2px]",
  bottom: "inset-x-0 bottom-0 h-[2px]",
  left: "inset-y-0 left-0 w-[2px]",
  right: "inset-y-0 right-0 w-[2px]",
};

/**
 * Crisp 2px luminous ice-teal scroll-progress hairline driven by `--scroll-progress`.
 * Automatically falls back to a passive scroll listener when rendered outside `SmoothScrollProvider`.
 */
export function ScrollProgressRail({
  position = "top",
  fixed = true,
  className,
  barClassName,
}: ScrollProgressRailProps) {
  const scrollCtx = useContext(SmoothScrollContext);
  const railRef = useRef<HTMLDivElement>(null);
  const isVertical = position === "left" || position === "right";

  useEffect(() => {
    if (scrollCtx || typeof window === "undefined") return;

    const updateProgress = () => {
      const el = railRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollCtx]);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none z-[60] overflow-hidden",
        fixed ? "fixed" : "absolute",
        CONTAINER_POSITION_CLASSES[position],
        className,
      )}
    >
      <div
        className={cn(
          "h-full w-full bg-gradient-to-r from-mint-rim via-mint-glow to-mint-rim shadow-[0_0_8px_rgba(147,196,205,0.5)] will-change-transform",
          isVertical
            ? "origin-top bg-gradient-to-b [transform:scaleY(var(--scroll-progress,0))]"
            : "origin-left [transform:scaleX(var(--scroll-progress,0))]",
          barClassName,
        )}
      />
    </div>
  );
}

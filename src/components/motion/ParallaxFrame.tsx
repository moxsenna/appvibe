import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  ensureMotionPlugins,
  gsap,
  useMotionCapabilities,
} from "@/lib/motion";

export type ParallaxFrameProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Vertical parallax travel percentage (-intensity to +intensity, default 8). */
  intensity?: number;
  /** Scale applied to the inner layer so edges remain covered during travel (default 1.08). */
  scale?: number;
  disabled?: boolean;
};

/**
 * Reusable scroll-scrubbed parallax media container.
 * Renders a static overflow-hidden frame when `prefersReducedMotion()` or `disabled` is true.
 */
export function ParallaxFrame({
  children,
  className,
  innerClassName,
  intensity = 8,
  scale = 1.08,
  disabled = false,
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();
  const isActive = canAnimate && !disabled;

  useLayoutEffect(() => {
    const frameEl = frameRef.current;
    const innerEl = innerRef.current;
    if (!frameEl || !innerEl || !isActive) return;

    ensureMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerEl,
        { yPercent: -intensity, scale },
        {
          yPercent: intensity,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: frameEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, frameRef);

    return () => {
      ctx.revert();
    };
  }, [isActive, intensity, scale]);

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden", className)}>
      <div
        ref={innerRef}
        className={cn(
          "h-full w-full",
          isActive && "will-change-transform",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

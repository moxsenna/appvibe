import { useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_DURATION,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  duration = STUDIO_DURATION.reveal,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionCapabilities();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.classList.add("is-visible");
      return;
    }

    ensureMotionPlugins();

    const delaySeconds = Math.max(0, delay) / 1000;
    const rect = el.getBoundingClientRect();
    const isAlreadyInView =
      typeof window !== "undefined" && rect.top <= window.innerHeight * 0.92;

    const ctx = gsap.context(() => {
      const baseVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        duration,
        delay: delaySeconds,
        ease: STUDIO_EASE,
        clearProps: "transform,opacity",
        onStart: () => {
          el.classList.add("is-visible");
        },
      };

      if (isAlreadyInView) {
        gsap.fromTo(el, { opacity: 0, y }, baseVars);
        return;
      }

      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          ...baseVars,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
            fastScrollEnd: true,
            onEnter: () => {
              el.classList.add("is-visible");
            },
          },
        },
      );
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, delay, y, duration]);

  return (
    <div ref={ref} className={cn(reducedMotion && "is-visible", className)}>
      {children}
    </div>
  );
}

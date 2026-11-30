import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";
import { playUiClick, playUiHover } from "@/lib/sound";

const MAX_MAGNETIC_PULL_PX = 22;

export type MagneticButtonProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  strength?: number;
  disabled?: boolean;
  /** Play subtle WebAudio feedback on hover/click when `[SFX]` is active (default true). */
  sound?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/**
 * Tactile magnetic container/control powered by `gsap.quickTo` (`0.28x` pull within bounds).
 * Includes clamped micro-press feedback and optional WebAudio hover/click ticks when unmuted.
 * Automatically disabled on touch/coarse pointers and `prefers-reduced-motion`.
 */
export function MagneticButton<T extends ElementType = "div">({
  as,
  children,
  strength = 0.28,
  disabled = false,
  sound = true,
  className,
  onClick,
  onPointerEnter,
  ...rest
}: MagneticButtonProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const elementRef = useRef<HTMLElement>(null);
  const { canUseCustomCursor } = useMotionCapabilities();
  const isEnabled = canUseCustomCursor && !disabled;

  useEffect(() => {
    const el = elementRef.current;
    if (!el || !isEnabled) return;

    let settleTween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, "x", {
        duration: 0.28,
        ease: STUDIO_EASE,
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.28,
        ease: STUDIO_EASE,
      });

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        settleTween?.kill();
        settleTween = null;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const offsetX = event.clientX - (rect.left + rect.width / 2);
        const offsetY = event.clientY - (rect.top + rect.height / 2);

        const clampedX = Math.max(
          -MAX_MAGNETIC_PULL_PX,
          Math.min(MAX_MAGNETIC_PULL_PX, offsetX * strength),
        );
        const clampedY = Math.max(
          -MAX_MAGNETIC_PULL_PX,
          Math.min(MAX_MAGNETIC_PULL_PX, offsetY * strength),
        );

        xTo(clampedX);
        yTo(clampedY);
      };

      const handlePointerDown = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        gsap.to(el, {
          scale: 0.975,
          duration: 0.12,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const handlePointerUp = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        gsap.to(el, {
          scale: 1,
          duration: 0.24,
          ease: STUDIO_EASE,
          overwrite: "auto",
        });
      };

      const handleReset = () => {
        settleTween?.kill();
        settleTween = gsap.to(el, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.65,
          ease: "elastic.out(1, 0.45)",
        });
      };

      el.addEventListener("pointermove", handlePointerMove);
      el.addEventListener("pointerdown", handlePointerDown);
      el.addEventListener("pointerup", handlePointerUp);
      el.addEventListener("pointerleave", handleReset);
      el.addEventListener("blur", handleReset);

      return () => {
        settleTween?.kill();
        el.removeEventListener("pointermove", handlePointerMove);
        el.removeEventListener("pointerdown", handlePointerDown);
        el.removeEventListener("pointerup", handlePointerUp);
        el.removeEventListener("pointerleave", handleReset);
        el.removeEventListener("blur", handleReset);
      };
    }, elementRef);

    return () => {
      ctx.revert();
    };
  }, [isEnabled, strength]);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (sound && !disabled && event.pointerType !== "touch") {
      playUiHover();
    }
    if (typeof onPointerEnter === "function") {
      onPointerEnter(event as never);
    }
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (sound && !disabled) {
      playUiClick();
    }
    if (typeof onClick === "function") {
      onClick(event as never);
    }
  };

  return (
    <Component
      ref={elementRef}
      onPointerEnter={handlePointerEnter}
      onClick={handleClick}
      className={cn(
        "inline-flex",
        isEnabled && "will-change-transform",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

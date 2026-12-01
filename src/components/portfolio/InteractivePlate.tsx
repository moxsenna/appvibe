import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";

export type InteractivePlateCursor = "view" | "demo" | "drag" | "cta";

export type InteractivePlateProps = {
  children: ReactNode;
  as?: "div" | "article";
  maxTilt?: number;
  liftY?: number;
  cursor?: InteractivePlateCursor;
  cursorLabel?: string;
  accent?: "mint" | "amber" | "petrol";
  onHoverChange?: (hovered: boolean) => void;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"div">, "children" | "className">;

const SPECULAR_GLOW: Record<NonNullable<InteractivePlateProps["accent"]>, string> = {
  mint: "radial-gradient(380px circle at var(--plate-x, 50%) var(--plate-y, 50%), rgba(127, 179, 188, 0.22), rgba(147, 196, 205, 0.08) 42%, transparent 72%)",
  amber:
    "radial-gradient(380px circle at var(--plate-x, 50%) var(--plate-y, 50%), rgba(251, 191, 36, 0.18), rgba(217, 119, 6, 0.07) 42%, transparent 72%)",
  petrol:
    "radial-gradient(380px circle at var(--plate-x, 50%) var(--plate-y, 50%), rgba(75, 127, 136, 0.16), rgba(31, 63, 71, 0.06) 45%, transparent 75%)",
};

/**
 * Tactile showcase container with pointer-tracked 3D perspective tilt via `gsap.quickTo`
 * and a cursor-following specular rim sheen. Disabled on touch devices and reduced motion.
 */
export function InteractivePlate({
  children,
  as = "div",
  maxTilt = 4.5,
  liftY = -4,
  cursor,
  cursorLabel,
  accent = "mint",
  onHoverChange,
  className,
  ...rest
}: InteractivePlateProps) {
  const Tag = as;
  const plateRef = useRef<HTMLDivElement>(null);
  const onHoverChangeRef = useRef(onHoverChange);
  onHoverChangeRef.current = onHoverChange;
  const { canUseCustomCursor } = useMotionCapabilities();

  useEffect(() => {
    const el = plateRef.current;
    if (!el || !canUseCustomCursor) return;

    const ctx = gsap.context(() => {
      gsap.set(el, { transformPerspective: 1100, transformStyle: "preserve-3d" });

      const rotX = gsap.quickTo(el, "rotationX", {
        duration: 0.36,
        ease: STUDIO_EASE,
      });
      const rotY = gsap.quickTo(el, "rotationY", {
        duration: 0.36,
        ease: STUDIO_EASE,
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.36,
        ease: STUDIO_EASE,
      });

      const handlePointerEnter = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        onHoverChangeRef.current?.(true);
        yTo(liftY);
      };

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const nx = (event.clientX - rect.left) / rect.width;
        const ny = (event.clientY - rect.top) / rect.height;

        const clampedX = Math.max(0, Math.min(1, nx));
        const clampedY = Math.max(0, Math.min(1, ny));

        el.style.setProperty("--plate-x", `${(clampedX * 100).toFixed(1)}%`);
        el.style.setProperty("--plate-y", `${(clampedY * 100).toFixed(1)}%`);

        rotY((clampedX - 0.5) * 2 * maxTilt);
        rotX(-(clampedY - 0.5) * 2 * maxTilt);
      };

      const handlePointerLeave = () => {
        onHoverChangeRef.current?.(false);
        rotX(0);
        rotY(0);
        yTo(0);
      };

      el.addEventListener("pointerenter", handlePointerEnter);
      el.addEventListener("pointermove", handlePointerMove);
      el.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        el.removeEventListener("pointerenter", handlePointerEnter);
        el.removeEventListener("pointermove", handlePointerMove);
        el.removeEventListener("pointerleave", handlePointerLeave);
      };
    }, plateRef);

    return () => {
      ctx.revert();
    };
  }, [canUseCustomCursor, liftY, maxTilt]);

  return (
    <Tag
      ref={plateRef as never}
      data-cursor={cursor}
      data-cursor-label={cursorLabel}
      className={cn(
        "group/plate relative overflow-hidden transition-[border-color,box-shadow] duration-300",
        canUseCustomCursor && "will-change-transform",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/plate:opacity-100"
        style={{ background: SPECULAR_GLOW[accent] }}
      />
      {children}
    </Tag>
  );
}

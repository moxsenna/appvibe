import {
  Children,
  cloneElement,
  Fragment,
  isValidElement,
  useLayoutEffect,
  useRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

export type KineticTextAs = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
export type KineticSplitMode = "words" | "lines";

export type KineticTextProps = {
  children: ReactNode;
  as?: KineticTextAs;
  splitBy?: KineticSplitMode;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  triggerStart?: string;
  className?: string;
  unitClassName?: string;
};

function extractTextSignature(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextSignature).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractTextSignature(node.props?.children);
  }
  return "";
}

function renderMaskedString(
  text: string,
  splitBy: KineticSplitMode,
  keyPrefix: string,
  unitClassName?: string,
): ReactNode {
  if (splitBy === "lines") {
    const lines = text.split("\n");
    return lines.map((line, index) => (
      <span key={`${keyPrefix}-line-${index}`} className="kinetic-mask">
        <span
          data-kinetic-unit
          className={cn("block", unitClassName)}
        >
          {line}
        </span>
      </span>
    ));
  }

  const tokens = text.split(/(\s+)/);
  return tokens.map((token, index) => {
    if (/^\s+$/.test(token)) {
      return <Fragment key={`${keyPrefix}-ws-${index}`}>{token}</Fragment>;
    }
    if (!token) return null;
    return (
      <span key={`${keyPrefix}-w-${index}`} className="kinetic-word-mask">
        <span
          data-kinetic-unit
          className={cn("inline-block", unitClassName)}
        >
          {token}
        </span>
      </span>
    );
  });
}

function renderSplitNodes(
  node: ReactNode,
  splitBy: KineticSplitMode,
  keyPrefix: string,
  unitClassName?: string,
): ReactNode {
  return Children.map(node, (child, index) => {
    const key = `${keyPrefix}-${index}`;

    if (typeof child === "string") {
      return renderMaskedString(child, splitBy, key, unitClassName);
    }

    if (typeof child === "number") {
      return renderMaskedString(String(child), splitBy, key, unitClassName);
    }

    if (isValidElement<{ children?: ReactNode }>(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>;
      if (el.props && el.props.children !== undefined) {
        return cloneElement(
          el,
          { key },
          renderSplitNodes(el.props.children, splitBy, key, unitClassName),
        );
      }
      return (
        <span
          key={key}
          className={splitBy === "lines" ? "kinetic-mask" : "kinetic-word-mask"}
        >
          <span
            data-kinetic-unit
            className={cn(
              splitBy === "lines" ? "block" : "inline-block",
              unitClassName,
            )}
          >
            {child}
          </span>
        </span>
      );
    }

    return child;
  });
}

/**
 * Splits headline/display text into masked words or lines, animating `yPercent: 105 -> 0`.
 * Keeps `opacity: 1` at all times; `immediate` settles in `< 450ms` for above-the-fold heroes.
 * On `prefersReducedMotion()`, renders plain text immediately with zero transform.
 */
export function KineticText({
  children,
  as = "h2",
  splitBy = "words",
  immediate = false,
  delay = 0,
  stagger,
  duration,
  triggerStart = "top 86%",
  className,
  unitClassName,
}: KineticTextProps) {
  const Tag = as;
  const rootRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useMotionCapabilities();
  const textSignature = extractTextSignature(children);

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl || reducedMotion) return;

    ensureMotionPlugins();

    const units = Array.from(
      rootEl.querySelectorAll<HTMLElement>("[data-kinetic-unit]"),
    );
    if (units.length === 0) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        const effectiveDuration = Math.min(duration ?? 0.34, 0.42);
        const maxStaggerSpan = Math.max(0, 0.43 - effectiveDuration);
        const defaultStagger = stagger ?? 0.024;
        const effectiveStagger =
          units.length > 1
            ? Math.min(defaultStagger, maxStaggerSpan / (units.length - 1))
            : 0;

        gsap.fromTo(
          units,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: effectiveDuration,
            stagger: effectiveStagger,
            delay,
            ease: STUDIO_EASE,
            clearProps: "transform",
          },
        );
        return;
      }

      gsap.fromTo(
        units,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: duration ?? 0.68,
          stagger: stagger ?? 0.04,
          delay,
          ease: STUDIO_EASE,
          clearProps: "transform",
          scrollTrigger: {
            trigger: rootEl,
            start: triggerStart,
            once: true,
          },
        },
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [
    reducedMotion,
    immediate,
    delay,
    stagger,
    duration,
    triggerStart,
    splitBy,
    textSignature,
  ]);

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      ref={rootRef as never}
      className={className}
    >
      {renderSplitNodes(children, splitBy, "kt", unitClassName)}
    </Tag>
  );
}

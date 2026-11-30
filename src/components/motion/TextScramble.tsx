import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useMotionCapabilities } from "@/lib/motion";

const SCRAMBLE_GLYPHS = "01/\\#_";

export type TextScrambleTrigger = "mount" | "hover" | "inview";

export type TextScrambleProps = {
  text: string;
  trigger?: TextScrambleTrigger;
  className?: string;
  as?: "span" | "p" | "div";
  duration?: number;
  delay?: number;
};

/**
 * Kinetic scramble character decoder cycling unresolved slots through `01/\#_`.
 * Renders plain target copy immediately when `prefers-reduced-motion` is enabled
 * and always exposes clean `sr-only` text for assistive technologies.
 */
export function TextScramble({
  text,
  trigger = "mount",
  className,
  as = "span",
  duration = 520,
  delay = 0,
}: TextScrambleProps) {
  const Tag = as;
  const { reducedMotion } = useMotionCapabilities();
  const hostRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const delayTimerRef = useRef<number | null>(null);
  const inViewTriggeredRef = useRef(false);

  const [display, setDisplay] = useState<string>(text);
  const [isScrambling, setIsScrambling] = useState(false);

  const cancelPending = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (delayTimerRef.current !== null) {
      window.clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
  }, []);

  const runScramble = useCallback(
    (targetText: string, scrambleDuration: number, startDelay = 0) => {
      cancelPending();

      if (reducedMotion || typeof window === "undefined" || !targetText) {
        setDisplay(targetText);
        setIsScrambling(false);
        return;
      }

      const start = () => {
        setIsScrambling(true);
        const startTime = performance.now();
        let lastFrameTime = 0;

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / Math.max(180, scrambleDuration));

          if (progress >= 1) {
            setDisplay(targetText);
            setIsScrambling(false);
            rafRef.current = null;
            return;
          }

          // Pace glyph cycling cleanly (~30fps) so characters stay crisp and legible.
          if (now - lastFrameTime >= 30) {
            lastFrameTime = now;
            const len = targetText.length;
            let output = "";
            for (let i = 0; i < len; i += 1) {
              const char = targetText[i];
              if (/\s/.test(char)) {
                output += char;
                continue;
              }
              const revealThreshold = (i / Math.max(1, len)) * 0.68;
              if (progress >= revealThreshold + 0.24) {
                output += char;
              } else {
                const glyphIdx = Math.floor(
                  Math.random() * SCRAMBLE_GLYPHS.length,
                );
                output += SCRAMBLE_GLYPHS[glyphIdx];
              }
            }
            setDisplay(output);
          }

          rafRef.current = window.requestAnimationFrame(tick);
        };

        rafRef.current = window.requestAnimationFrame(tick);
      };

      if (startDelay > 0) {
        delayTimerRef.current = window.setTimeout(start, startDelay);
      } else {
        start();
      }
    },
    [cancelPending, reducedMotion],
  );

  useEffect(() => {
    if (reducedMotion) {
      cancelPending();
      setDisplay(text);
      setIsScrambling(false);
      return;
    }

    if (trigger === "mount") {
      runScramble(text, duration, delay);
      return cancelPending;
    }

    if (trigger === "hover") {
      cancelPending();
      setDisplay(text);
      setIsScrambling(false);
      return cancelPending;
    }

    // trigger === "inview"
    setDisplay(text);
    setIsScrambling(false);

    if (inViewTriggeredRef.current) {
      runScramble(text, duration, delay);
      return cancelPending;
    }

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      inViewTriggeredRef.current = true;
      runScramble(text, duration, delay);
      return cancelPending;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            inViewTriggeredRef.current = true;
            runScramble(text, duration, delay);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelPending();
    };
  }, [text, trigger, duration, delay, reducedMotion, runScramble, cancelPending]);

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const handleReplay =
    trigger === "hover"
      ? () => {
          runScramble(text, Math.min(duration, 400), 0);
        }
      : undefined;

  return (
    <Tag
      ref={hostRef as never}
      onMouseEnter={handleReplay}
      onFocus={handleReplay}
      className={cn(className)}
    >
      {isScrambling ? (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">{display}</span>
        </>
      ) : (
        text
      )}
    </Tag>
  );
}

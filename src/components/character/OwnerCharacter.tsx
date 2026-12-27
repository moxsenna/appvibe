import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { joinOwnerStage, type OwnerSlot } from "./ownerStage";

export interface OwnerCharacterProps {
  className?: string;
  /** Accessible description of the character; pass an empty string when he is decorative. */
  label?: string;
  /** Scripts gaze and pose for this spot; without it he follows the pointer. */
  direct?: OwnerSlot["direct"];
  onReady?: () => void;
  onUnavailable?: () => void;
  /** Use a native wave button when the character is interactive. */
  waveLabel?: ReactNode;
}

/** A spot where the studio owner can stand. All spots on a page share one character. */
export function OwnerCharacter({
  className,
  label = "Karakter 3D pendiri AppVibe Studio",
  direct,
  onReady,
  onUnavailable,
  waveLabel,
}: OwnerCharacterProps) {
  const host = useRef<HTMLSpanElement>(null);
  const latest = useRef({ direct, onReady, onUnavailable });
  latest.current = { direct, onReady, onUnavailable };
  const directed = Boolean(direct);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const { greet, leave } = joinOwnerStage({
      el,
      direct: directed ? (scene) => latest.current.direct?.(scene) ?? {} : undefined,
      onReady: () => {
        setLoaded(true);
        latest.current.onReady?.();
      },
      onUnavailable: () => latest.current.onUnavailable?.(),
    });
    const trigger = el.closest("button") ?? el;
    trigger.addEventListener("click", greet);
    return () => {
      trigger.removeEventListener("click", greet);
      leave();
    };
  }, [directed]);

  const classes = cn("transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0", className);
  const canvas = <span ref={host} style={{ display: "block", width: "100%", height: "100%" }} aria-hidden="true" />;
  if (waveLabel) return <button className={classes} type="button" disabled={!loaded}>{canvas}{waveLabel}</button>;
  return label
    ? <div className={classes} role="img" aria-label={label}>{canvas}</div>
    : <div className={classes} aria-hidden="true">{canvas}</div>;
}

export default OwnerCharacter;

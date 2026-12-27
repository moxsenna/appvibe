import { useEffect, useRef, useState, type ComponentType } from "react";
import { cn } from "@/lib/cn";
import type { OwnerCharacterProps } from "./OwnerCharacter";
import { canAutoLoadOwner, loadOwnerCharacter } from "./loadOwner";

export interface OwnerSpotProps {
  className?: string;
  /** Same pose as an image: used on phones, for reduced motion and until 3D is ready. */
  still: string;
  direct: NonNullable<OwnerCharacterProps["direct"]>;
}

/** Decorative stop for the 3D owner further down a page; upgrades itself when scrolled near. */
export function OwnerSpot({ className, still, direct }: OwnerSpotProps) {
  const host = useRef<HTMLDivElement>(null);
  const [Character, setCharacter] = useState<ComponentType<OwnerCharacterProps>>();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || !canAutoLoadOwner()) return;
    let cancelled = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        loadOwnerCharacter()
          .then((component) => !cancelled && setCharacter(() => component))
          .catch(() => {}); // the still stays
      },
      { rootMargin: "700px 0px" },
    );
    near.observe(el);
    return () => {
      cancelled = true;
      near.disconnect();
    };
  }, []);

  return (
    <div ref={host} className={cn("pointer-events-none", className)} aria-hidden="true">
      {!ready && (
        <img src={still} alt="" width={640} height={800} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
      )}
      {Character && (
        <Character
          label=""
          direct={direct}
          className="absolute inset-0 h-full w-full transition-none"
          onReady={() => setReady(true)}
          onUnavailable={() => {
            setReady(false);
            setCharacter(undefined);
          }}
        />
      )}
    </div>
  );
}

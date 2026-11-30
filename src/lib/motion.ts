import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pluginsRegistered = false;

/**
 * Registers GSAP plugins idempotently in browser environments.
 */
export function ensureMotionPlugins(): void {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  pluginsRegistered = true;
}

ensureMotionPlugins();

export { gsap, ScrollTrigger };

export const STUDIO_EASE = "power3.out" as const;
export const STUDIO_EASE_IN_OUT = "power3.inOut" as const;
export const STUDIO_EASE_EXPO = "expo.out" as const;
export const STUDIO_SPRING_EASE = "elastic.out(1, 0.5)" as const;
export const STUDIO_CURVE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)" as const;

export const STUDIO_DURATION = {
  fast: 0.28,
  base: 0.45,
  reveal: 0.72,
  slow: 1.0,
} as const;

const BLUEPRINT_STORAGE_KEY = "appvibe_blueprint_grid";
const BLUEPRINT_EVENT = "appvibe:blueprint-change";

function syncBlueprintDom(active: boolean): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (active) {
    root.setAttribute("data-blueprint", "true");
  } else {
    root.removeAttribute("data-blueprint");
  }
}

/**
 * Returns whether the architectural blueprint grid HUD (`[data-blueprint="true"]`) is active.
 */
export function isBlueprintEnabled(): boolean {
  if (typeof document === "undefined") return false;
  if (document.documentElement.hasAttribute("data-blueprint")) {
    return document.documentElement.getAttribute("data-blueprint") === "true";
  }
  try {
    return window.sessionStorage.getItem(BLUEPRINT_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * Sets `[data-blueprint="true"]` on `document.documentElement` and persists in `sessionStorage`.
 */
export function setBlueprintEnabled(enabled: boolean): boolean {
  if (typeof window === "undefined") return false;
  syncBlueprintDom(enabled);
  try {
    window.sessionStorage.setItem(
      BLUEPRINT_STORAGE_KEY,
      enabled ? "true" : "false",
    );
  } catch {
    // Ignore storage restrictions.
  }
  try {
    window.dispatchEvent(
      new CustomEvent<{ enabled: boolean }>(BLUEPRINT_EVENT, {
        detail: { enabled },
      }),
    );
  } catch {
    // Ignore event dispatch failures.
  }
  return enabled;
}

/**
 * Toggles the architectural blueprint grid overlay ON/OFF.
 */
export function toggleBlueprintEnabled(): boolean {
  return setBlueprintEnabled(!isBlueprintEnabled());
}

/**
 * Subscribes to architectural blueprint grid mode changes.
 */
export function subscribeBlueprintEnabled(
  listener: (enabled: boolean) => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleCustom = (event: Event) => {
    const detail = (event as CustomEvent<{ enabled?: boolean }>).detail;
    listener(
      typeof detail?.enabled === "boolean"
        ? detail.enabled
        : isBlueprintEnabled(),
    );
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key === BLUEPRINT_STORAGE_KEY) {
      const next = isBlueprintEnabled();
      syncBlueprintDom(next);
      listener(next);
    }
  };

  window.addEventListener(BLUEPRINT_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(BLUEPRINT_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

/**
 * React hook syncing `[data-blueprint="true"]` attribute state on `<html>`.
 */
export function useBlueprintMode(): readonly [boolean, () => boolean] {
  const [enabled, setEnabled] = useState<boolean>(() => isBlueprintEnabled());

  useEffect(() => {
    const initial = isBlueprintEnabled();
    syncBlueprintDom(initial);
    setEnabled(initial);
    return subscribeBlueprintEnabled(setEnabled);
  }, []);

  return [enabled, toggleBlueprintEnabled] as const;
}

export type MotionCapabilities = {
  reducedMotion: boolean;
  finePointer: boolean;
  canAnimate: boolean;
  canUseCustomCursor: boolean;
  isMobileViewport: boolean;
};

/**
 * Returns true when the user has requested reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Returns true on devices with hover support and a fine pointing device (mouse/trackpad).
 */
export function isFinePointer(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Returns true on touch/coarse pointer devices.
 */
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(pointer: coarse)").matches;
}

/**
 * Returns true when viewport width is below the desktop tablet threshold (< 768px).
 */
export function isMobileViewport(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(max-width: 767px)").matches;
}

/**
 * Reads a synchronous snapshot of current device motion capabilities.
 */
export function getMotionCapabilities(): MotionCapabilities {
  const reducedMotion = prefersReducedMotion();
  const finePointer = isFinePointer();
  const mobileViewport = isMobileViewport();

  return {
    reducedMotion,
    finePointer,
    canAnimate: !reducedMotion,
    canUseCustomCursor: finePointer && !reducedMotion,
    isMobileViewport: mobileViewport,
  };
}

/**
 * Subscribes reactively to media query changes affecting motion and pointer fidelity.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const [capabilities, setCapabilities] = useState<MotionCapabilities>(
    getMotionCapabilities,
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const update = () => {
      const next = getMotionCapabilities();
      setCapabilities((prev) => {
        if (
          prev.reducedMotion === next.reducedMotion &&
          prev.finePointer === next.finePointer &&
          prev.isMobileViewport === next.isMobileViewport
        ) {
          return prev;
        }
        return next;
      });
    };

    update();

    reducedQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);

    return () => {
      reducedQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  return capabilities;
}

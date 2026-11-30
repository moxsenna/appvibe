import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useInRouterContext, useLocation } from "react-router-dom";
import Lenis, { type LenisOptions, type ScrollToOptions } from "lenis";
import {
  ensureMotionPlugins,
  gsap,
  ScrollTrigger,
  useMotionCapabilities,
} from "@/lib/motion";

export type ScrollToTarget = number | string | HTMLElement;
export type SmoothScrollToOptions = ScrollToOptions;

export type SmoothScrollContextValue = {
  lenis: Lenis | null;
  scrollTo: (target: ScrollToTarget, options?: SmoothScrollToOptions) => void;
  velocity: number;
};

export type SmoothScrollProviderProps = {
  children: ReactNode;
  disabled?: boolean;
  options?: LenisOptions;
};

const MAX_CSS_VELOCITY = 40;
const VELOCITY_STATE_THROTTLE_MS = 90;

function nativeScrollTo(
  target: ScrollToTarget,
  options: SmoothScrollToOptions | undefined,
  reducedMotion: boolean,
): void {
  if (typeof window === "undefined") return;
  const behavior: ScrollBehavior =
    reducedMotion || options?.immediate ? "auto" : "smooth";

  if (typeof target === "number") {
    window.scrollTo({ top: target + (options?.offset ?? 0), behavior });
    return;
  }

  const element =
    typeof target === "string" ? document.querySelector(target) : target;

  if (!element) return;

  if (options?.offset) {
    const top =
      element.getBoundingClientRect().top + window.scrollY + options.offset;
    window.scrollTo({ top, behavior });
    return;
  }

  element.scrollIntoView({ behavior, block: "start" });
}

export const SmoothScrollContext =
  createContext<SmoothScrollContextValue | null>(null);

function SmoothScrollRouteSync({
  lenisRef,
}: {
  lenisRef: RefObject<Lenis | null>;
}) {
  const location = useLocation();
  const isInitialMountRef = useRef(true);

  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty("--scroll-velocity", "0");
    }

    const rafId = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });

    const settleId = window.setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
    };
  }, [location.pathname, location.search, location.hash, lenisRef]);

  return null;
}

/**
 * Provides unified Lenis smooth scrolling synchronized with GSAP's ticker and ScrollTrigger.
 * Exposes `--scroll-velocity` (clamped [-40, 40]) and `--scroll-progress` ([0, 1]) on `:root`.
 * Automatically bypasses Lenis when `prefersReducedMotion()` or `disabled` is true.
 */
export function SmoothScrollProvider({
  children,
  disabled = false,
  options,
}: SmoothScrollProviderProps) {
  const { reducedMotion } = useMotionCapabilities();
  const inRouter = useInRouterContext();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [velocity, setVelocity] = useState(0);

  const lenisRef = useRef<Lenis | null>(null);
  const optionsRef = useRef<LenisOptions | undefined>(options);
  optionsRef.current = options;
  const lastProgressCssRef = useRef("");
  const lastVelocityCssRef = useRef("");
  const lastStateSyncMsRef = useRef(0);
  const lastStateVelocityRef = useRef(0);

  const syncScrollVars = useCallback((progress: number, rawVelocity: number) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;

    const clampedProgress = Math.min(
      1,
      Math.max(0, Number.isFinite(progress) ? progress : 0),
    );
    const clampedVelocity =
      !Number.isFinite(rawVelocity) || Math.abs(rawVelocity) < 0.005
        ? 0
        : Math.min(MAX_CSS_VELOCITY, Math.max(-MAX_CSS_VELOCITY, rawVelocity));

    const progressCss = clampedProgress.toFixed(4);
    const velocityCss =
      clampedVelocity === 0 ? "0" : clampedVelocity.toFixed(3);

    if (progressCss !== lastProgressCssRef.current) {
      lastProgressCssRef.current = progressCss;
      root.style.setProperty("--scroll-progress", progressCss);
    }

    if (velocityCss !== lastVelocityCssRef.current) {
      lastVelocityCssRef.current = velocityCss;
      root.style.setProperty("--scroll-velocity", velocityCss);
    }

    const now = performance.now();
    const isSettledToZero =
      clampedVelocity === 0 && lastStateVelocityRef.current !== 0;
    const enoughTimeElapsed =
      now - lastStateSyncMsRef.current >= VELOCITY_STATE_THROTTLE_MS;

    if (
      isSettledToZero ||
      (enoughTimeElapsed &&
        Math.abs(clampedVelocity - lastStateVelocityRef.current) >= 0.05)
    ) {
      lastStateSyncMsRef.current = now;
      lastStateVelocityRef.current = clampedVelocity;
      setVelocity(Number(clampedVelocity.toFixed(2)));
    }
  }, []);

  useEffect(() => {
    ensureMotionPlugins();

    if (typeof window === "undefined") return;

    const shouldBypass = disabled || reducedMotion;

    if (shouldBypass) {
      lenisRef.current = null;
      setLenisInstance(null);
      syncScrollVars(0, 0);

      const updateNativeProgress = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        syncScrollVars(progress, 0);
      };

      updateNativeProgress();
      window.addEventListener("scroll", updateNativeProgress, { passive: true });
      window.addEventListener("resize", updateNativeProgress, { passive: true });

      return () => {
        window.removeEventListener("scroll", updateNativeProgress);
        window.removeEventListener("resize", updateNativeProgress);
      };
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
      respectReducedMotion: true,
      ...optionsRef.current,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);
    syncScrollVars(lenis.progress, 0);

    const handleLenisScroll = (instance: Lenis) => {
      ScrollTrigger.update();
      syncScrollVars(instance.progress, instance.velocity);
    };

    const unsubscribeScroll = lenis.on("scroll", handleLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshRaf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshRaf);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      unsubscribeScroll();
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
      syncScrollVars(lastProgressCssRef.current ? Number(lastProgressCssRef.current) : 0, 0);
    };
  }, [disabled, reducedMotion, syncScrollVars]);

  const scrollTo = useCallback(
    (target: ScrollToTarget, scrollOptions?: SmoothScrollToOptions) => {
      const lenis = lenisRef.current;
      if (lenis && !disabled && !reducedMotion) {
        lenis.scrollTo(target, scrollOptions);
        return;
      }
      nativeScrollTo(target, scrollOptions, reducedMotion);
    },
    [disabled, reducedMotion],
  );

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: lenisInstance,
      scrollTo,
      velocity,
    }),
    [lenisInstance, scrollTo, velocity],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {inRouter && <SmoothScrollRouteSync lenisRef={lenisRef} />}
      {children}
    </SmoothScrollContext.Provider>
  );
}

/**
 * Accesses the SmoothScroll context (`lenis`, `scrollTo`, `velocity`).
 * Returns a safe native fallback when used outside `SmoothScrollProvider`.
 */
export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);

  const fallbackScrollTo = useCallback(
    (target: ScrollToTarget, options?: SmoothScrollToOptions) => {
      nativeScrollTo(target, options, false);
    },
    [],
  );

  if (ctx) return ctx;

  return {
    lenis: null,
    scrollTo: fallbackScrollTo,
    velocity: 0,
  };
}

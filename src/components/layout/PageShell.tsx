import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { BlueprintOverlay } from "@/components/motion/BlueprintOverlay";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import {
  ensureMotionPlugins,
  ScrollTrigger,
  useMotionCapabilities,
} from "@/lib/motion";
import { resolveRoute } from "@/lib/routes";
import { useDict } from "@/i18n/use-dict";

export type HeaderTheme = "dark" | "light";

type PageShellProps = {
  children: ReactNode;
  showMobileConsultation?: boolean;
  headerTheme?: HeaderTheme;
};

let lastMountedRouteKey: string | null = null;

function isStandaloneDemoRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized.startsWith("/demo/") || normalized.startsWith("/en/demos/");
}

function inferRouteHeaderTheme(pathname: string): HeaderTheme {
  const resolved = resolveRoute(pathname);
  if (!resolved) return "light";

  switch (resolved.key) {
    case "home":
    case "services":
    case "industries":
    case "about":
    case "contact":
    case "demo":
      return "dark";
    case "blog":
    case "blogPost":
    case "privacy":
    case "terms":
    case "uses":
    case "portfolio":
    case "portfolioDetail":
      return "light";
    default:
      return "light";
  }
}

function detectFirstSectionTheme(mainEl: HTMLElement | null): HeaderTheme | null {
  if (!mainEl) return null;
  const stageRoot = mainEl.querySelector<HTMLElement>(":scope > [data-route-stage]") ?? mainEl;
  const firstChild = stageRoot.firstElementChild;
  if (!firstChild) return null;

  const surfaceAttr =
    firstChild.getAttribute("data-surface") ??
    firstChild
      .querySelector(":scope > [data-surface]")
      ?.getAttribute("data-surface");

  if (surfaceAttr === "obsidian") return "dark";
  if (surfaceAttr === "light") return "light";
  return null;
}

export function PageShell({
  children,
  showMobileConsultation = true,
  headerTheme,
}: PageShellProps) {
  const { common } = useDict();
  const location = useLocation();
  const navigationType = useNavigationType();
  const { lenis, scrollTo } = useSmoothScroll();
  const { reducedMotion } = useMotionCapabilities();
  const mainRef = useRef<HTMLElement>(null);
  const lastLocationKeyRef = useRef<string | null>(null);

  const isStandaloneDemo = isStandaloneDemoRoute(location.pathname);

  const [prevPathname, setPrevPathname] = useState(location.pathname);
  const [activeEnterKey, setActiveEnterKey] = useState<string | null>(() => {
    if (reducedMotion || isStandaloneDemo) return null;
    if (lastMountedRouteKey !== null && lastMountedRouteKey !== location.key) {
      return location.key;
    }
    return null;
  });

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setActiveEnterKey(
      !reducedMotion && !isStandaloneDemo ? location.key : null,
    );
  }

  const isRouteEntering =
    !reducedMotion && !isStandaloneDemo && activeEnterKey === location.key;

  const [detectedTheme, setDetectedTheme] = useState<HeaderTheme>(() =>
    headerTheme ?? inferRouteHeaderTheme(location.pathname),
  );

  const resolvedHeaderTheme = headerTheme ?? detectedTheme;

  useLayoutEffect(() => {
    if (headerTheme) {
      setDetectedTheme(headerTheme);
      return;
    }
    const domTheme = detectFirstSectionTheme(mainRef.current);
    setDetectedTheme(domTheme ?? inferRouteHeaderTheme(location.pathname));
  }, [headerTheme, location.pathname, children]);

  useEffect(() => {
    lastMountedRouteKey = location.key;
  }, [location.key]);

  useEffect(() => {
    if (!isRouteEntering) return;

    const clearTimer = window.setTimeout(() => {
      setActiveEnterKey(null);
    }, 300);

    return () => window.clearTimeout(clearTimer);
  }, [isRouteEntering, location.key]);

  useEffect(() => {
    const isInitialMount = lastLocationKeyRef.current === null;
    lastLocationKeyRef.current = location.key;

    if (location.hash) {
      const targetHash = location.hash;
      const timerId = window.setTimeout(() => {
        scrollTo(targetHash, { offset: -76 });
      }, 90);
      return () => window.clearTimeout(timerId);
    }

    if (!isInitialMount || (navigationType !== "POP" && window.scrollY > 0)) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  }, [location.key, location.pathname, location.hash, navigationType, lenis, scrollTo]);

  useEffect(() => {
    ensureMotionPlugins();

    const rafId = window.requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    });

    const settleId = window.setTimeout(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
    };
  }, [location.pathname, location.search, location.hash, lenis]);

  return (
    <div
      data-header-theme={resolvedHeaderTheme}
      className="flex min-h-screen flex-col overflow-x-clip"
    >
      {!isStandaloneDemo && <IntroCurtain />}
      {!isStandaloneDemo && <BlueprintOverlay />}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-obsidian focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F6F7F8] focus:ring-2 focus:ring-mint-rim"
      >
        {common.aria.skipToContent}
      </a>
      <Navbar theme={resolvedHeaderTheme} />
      <main ref={mainRef} id="main-content" className="flex-1">
        <div
          key={location.pathname}
          data-route-stage=""
          onAnimationEnd={() => setActiveEnterKey(null)}
          className={isRouteEntering ? "route-enter" : undefined}
        >
          {children}
        </div>
      </main>
      <Footer className={showMobileConsultation ? "pb-20 md:pb-0" : undefined} />
      {showMobileConsultation && <MobileStickyCTA />}
    </div>
  );
}

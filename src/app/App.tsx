import { useSyncExternalStore } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CustomCursor } from "@/components/motion/CustomCursor";

function subscribeToRouter(onStoreChange: () => void) {
  return router.subscribe(() => {
    onStoreChange();
  });
}

function getRouterPathname(): string {
  return router.state.location.pathname;
}

/**
 * Interactive standalone demos (`/demo/:slug` and `/en/demos/:slug`) run their own
 * isolated shells, iframes, and ERP tables; index routes (`/demo`, `/en/demos`)
 * remain full marketing pages with smooth scroll and custom cursor enabled.
 */
function isStandaloneDemoRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized.startsWith("/demo/") || normalized.startsWith("/en/demos/");
}

export function App() {
  const pathname = useSyncExternalStore(
    subscribeToRouter,
    getRouterPathname,
    () => "/",
  );
  const disableMotionChrome = isStandaloneDemoRoute(pathname);

  return (
    <SmoothScrollProvider disabled={disableMotionChrome}>
      <RouterProvider router={router} />
      {!disableMotionChrome && <CustomCursor />}
    </SmoothScrollProvider>
  );
}

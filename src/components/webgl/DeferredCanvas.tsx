import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

// Suspense alone starts loading an offscreen WebGL chunk immediately.
export function DeferredCanvas({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "360px 0px" });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="h-full w-full">
      {near ? <Suspense fallback={fallback}>{children}</Suspense> : null}
    </div>
  );
}


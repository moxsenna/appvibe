import { useEffect, useRef, useState, type ComponentType } from "react";
import { Hand, LoaderCircle } from "lucide-react";
import type { OwnerCharacterProps } from "@/components/character/OwnerCharacter";
import { canAutoLoadOwner, loadOwnerCharacter } from "@/components/character/loadOwner";
import { useLang } from "@/i18n/use-lang";
import { useMotionCapabilities } from "@/lib/motion";

export function HeroFounder() {
  const { lang } = useLang();
  const { reducedMotion } = useMotionCapabilities();
  const [Character, setCharacter] = useState<ComponentType<OwnerCharacterProps>>();
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const isId = lang === "id";
  const wave = isId ? "Sapa Bima" : "Say hi to Bima";
  const loading = status === "loading";
  const active = !reducedMotion && status === "ready";

  const fail = () => {
    setCharacter(undefined);
    setStatus("failed");
  };
  const activate = async () => {
    if (loading || status === "ready") return;
    setStatus("loading");
    try {
      const component = await loadOwnerCharacter();
      setCharacter(() => component);
    } catch {
      fail();
    }
  };

  // Desktop visitors meet the live version without asking, once the page itself has settled.
  const start = useRef(activate);
  start.current = activate;
  useEffect(() => {
    if (reducedMotion || !canAutoLoadOwner()) return;
    let idle = 0;
    let timer = 0;
    const settle = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => start.current(), { timeout: 2500 });
      else timer = globalThis.setTimeout(() => start.current(), 900) as unknown as number;
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      window.removeEventListener("load", settle);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, [reducedMotion]);

  return (
    <div className="studio-hero__founder">
      <div className="studio-hero__portrait">
        {!active && (
          <img src="/images/about/owner-hero.webp" alt="Bima Putra Sena" width={640} height={800} fetchPriority="high" />
        )}
        {Character && (
          <Character
            className={reducedMotion ? "hidden" : "absolute inset-0 h-full w-full transition-none"}
            waveLabel={<span className="studio-hero__wave"><Hand size={16} />{wave}</span>}
            onReady={() => setStatus("ready")}
            onUnavailable={fail}
          />
        )}
        {!active && !reducedMotion && (
          <button type="button" className="absolute inset-0" onClick={activate} aria-busy={loading}>
            <span className="studio-hero__wave" aria-live="polite">
              {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Hand size={16} />}
              {loading ? (isId ? "Memuat 3D" : "Loading 3D")
                : status === "failed" ? (isId ? "Coba lagi" : "Retry")
                : wave + " · 3D"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}


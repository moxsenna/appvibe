import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";
import { ensureMotionPlugins, gsap } from "@/lib/motion";
import type { TransformationNodeSpec } from "./ChaosToSystemChapter";

/** Below this the header, Bima and four cards no longer fit on one screen. */
const MIN_HEIGHT = 540;
/** Scroll progress at which the fingers snap and the cards start to align. */
const SNAP_AT = 0.35;
/** Scattered start of each card; percentages of its own width, so it stays on screen. */
const SCATTER = [
  { xPercent: -5, y: -4, rotate: -4.5 },
  { xPercent: 6, y: 3, rotate: 4 },
  { xPercent: -6, y: -2, rotate: 3.5 },
  { xPercent: 5, y: 5, rotate: -4 },
] as const;

const fits = () => window.innerWidth < 1024 && window.innerHeight >= MIN_HEIGHT;

/**
 * Whether to show the scroll scene. Only re-checked when the width changes: a phone's
 * address bar changes the height mid-scroll and must not swap the layout.
 */
export function useChaosMobileScene(reducedMotion: boolean) {
  const [fit, setFit] = useState(fits);
  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      setFit(fits());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return fit && !reducedMotion;
}

/** Phone and tablet version of the chaos scene: a sticky screen scrubbed by native scroll. */
export function ChaosMobileScene({ nodes }: { nodes: readonly TransformationNodeSpec[] }) {
  const { lang } = useLang();
  const isId = lang === "id";
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<0 | 1 | 2>(0);

  useLayoutEffect(() => {
    const trackEl = track.current;
    const stageEl = stage.current;
    if (!trackEl || !stageEl) return;
    ensureMotionPlugins();

    const ctx = gsap.context((self) => {
      const all = (selector: string) => self.selector!(selector) as HTMLElement[];
      const cards = all("[data-card]");
      cards.forEach((card, i) => gsap.set(card, { ...SCATTER[i % SCATTER.length], scale: 0.9 }));
      gsap.set(all("[data-system]"), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(all("[data-chaos]"), { clipPath: "inset(0% 0% 0% 0%)" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: trackEl,
          start: "top 64px",
          end: () => `+=${trackEl.offsetHeight - stageEl.offsetHeight}`,
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => setStep(progress < SNAP_AT ? 0 : progress < 0.8 ? 1 : 2),
        },
      });

      tl.fromTo("[data-meter]", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      cards.forEach((card, i) => {
        const { xPercent, rotate } = SCATTER[i % SCATTER.length]!;
        const at = SNAP_AT + i * 0.06;
        tl.to(card, { xPercent: xPercent * 1.25, rotate: rotate * 1.25, duration: SNAP_AT }, 0);
        tl.to(card, { xPercent: 0, y: 0, rotate: 0, scale: 1, duration: 0.24, ease: "power2.inOut" }, at);
        // both layers share one rising edge, so a card is never blank
        tl.to(card.querySelector("[data-chaos]"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.14 }, at + 0.06);
        tl.to(card.querySelector("[data-system]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.14 }, at + 0.06);
      });
      // hold the finished stack for a moment before the screen lets go
      tl.to({}, { duration: 0.12 }, 0.88);
    }, stageEl);

    return () => ctx.revert();
  }, [lang]);

  const status = isId
    ? ["Proses tercecer", "Menyatukan alur", "Satu sistem"]
    : ["Scattered work", "Aligning the flow", "One system"];

  return (
    <div ref={track} className="studio-chaos__track lg:hidden">
      <div ref={stage} className="studio-chaos__sticky">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid" aria-hidden="true" />
        <Container className="relative z-10 flex h-full flex-col py-4 md:py-8">
          <h2 className="font-onest text-[clamp(1.45rem,6.2vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#F6F7F8]">
            {isId ? "Dari alur manual yang tercecer — " : "From scattered manual workflows — "}
            <em className="font-serif-accent font-normal italic text-mint-glow">
              {isId ? "menjadi satu Business OS." : "into one unified Business OS."}
            </em>
          </h2>

          <div className="mt-3 flex items-center gap-3" aria-hidden="true">
            <span
              className={cn(
                "w-[8.5rem] shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200",
                step === 0 ? "text-amber-200" : "text-mint-glow",
              )}
            >
              {status[step]}
            </span>
            <span className="studio-chaos__meter-track">
              <span data-meter="" className="studio-chaos__meter-fill block" />
            </span>
          </div>

          <div className="relative min-h-0 flex-1" aria-hidden="true">
            {(["worry", "snap"] as const).map((pose) => (
              <img
                key={pose}
                src={`/images/about/owner-${pose}.webp`}
                alt=""
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className={cn(
                  "absolute inset-0 h-full w-full object-contain object-bottom transition-[opacity,transform] duration-200",
                  (pose === "snap") === step > 0 ? "scale-100" : "scale-95 opacity-0",
                )}
              />
            ))}
          </div>

          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            {nodes.map((node) => (
              <li key={node.id} data-card="" className="studio-chaos__mini grid">
                <Face
                  kind="chaos"
                  tag={pick(node.chaosTag, lang)}
                  title={pick(node.chaosTitle, lang)}
                  detail={pick(node.chaosDetail, lang)}
                  note={pick(node.chaosMetric, lang)}
                />
                <Face
                  kind="system"
                  tag={`Node ${node.index}`}
                  title={pick(node.systemTitle, lang)}
                  detail={pick(node.systemDetail, lang)}
                  note={pick(node.systemStatus, lang)}
                />
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </div>
  );
}

interface FaceProps {
  kind: "chaos" | "system";
  tag: string;
  title: string;
  detail: string;
  note: string;
}

function Face({ kind, tag, title, detail, note }: FaceProps) {
  const system = kind === "system";
  const Icon = system ? CheckCircle2 : AlertTriangle;
  return (
    <div
      {...{ [`data-${kind}`]: "" }}
      className={cn(
        "col-start-1 row-start-1 flex items-start gap-3 rounded-[3px] border px-3 py-2 sm:p-4",
        system ? "studio-chaos__mini-system" : "studio-chaos__mini-chaos",
      )}
    >
      <Icon size={16} aria-hidden="true" className={cn("mt-1 shrink-0", system ? "text-mint-glow" : "text-amber-300")} />
      <div className="min-w-0">
        <h3 className="font-onest text-[15px] font-bold leading-snug tracking-[-0.01em] text-[#F6F7F8] sm:text-lg">{title}</h3>
        <p className="mt-1 hidden text-sm leading-relaxed text-[#CBD5DC] sm:block">{detail}</p>
        <p
          className={cn(
            "mt-0.5 truncate font-mono text-[11px] sm:mt-2",
            system ? "text-mint-glow" : "text-amber-200",
          )}
        >
          <span className="hidden sm:inline">{tag} · </span>
          {note}
        </p>
      </div>
    </div>
  );
}

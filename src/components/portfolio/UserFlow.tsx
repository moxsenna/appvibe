import { useLayoutEffect, useRef } from "react";
import type { PortfolioItem } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLang } from "@/i18n/use-lang";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

type UserFlowProps = {
  item: PortfolioItem;
};

export function UserFlow({ item }: UserFlowProps) {
  const { lang } = useLang();
  const steps = item.userFlow[lang];
  const listRef = useRef<HTMLOListElement>(null);
  const { canAnimate } = useMotionCapabilities();

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl || !canAnimate) return;

    ensureMotionPlugins();
    const items = listEl.querySelectorAll<HTMLElement>("[data-flow-step]");
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: listEl,
            start: "top 85%",
            once: true,
          },
        },
      );
    }, listRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate, item.slug]);

  return (
    <section className="border-t border-av-border bg-av-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeader
          eyebrow={lang === "id" ? "Alur pengguna" : "User flow"}
          title={
            lang === "id"
              ? "Dari kunjungan pertama sampai menghubungi bisnis"
              : "From first visit to contacting the business"
          }
        />
        <ol
          ref={listRef}
          className="mt-10 max-w-3xl border-l-2 border-petrol/25 pl-0"
        >
          {steps.map((step, index) => (
            <li
              key={step}
              data-flow-step=""
              className="relative pb-8 pl-10 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-md border border-mint-glow/40 bg-obsidian font-mono text-xs font-semibold text-mint-glow shadow-sm"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="rounded-lg border border-av-border-soft bg-editorial-paper/45 px-4 py-3">
                <p className="max-w-[60ch] text-[15px] leading-relaxed text-av-text">
                  {step}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

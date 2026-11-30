import { useLayoutEffect, useMemo, useRef } from "react";
import type { DemoItem } from "@/types/demo";
import { DemoCard } from "@/components/demos/DemoCard";
import { Card } from "@/components/ui/Card";
import { useLang } from "@/i18n/use-lang";
import { gsap, STUDIO_EASE, useMotionCapabilities } from "@/lib/motion";

type DemoGridProps = {
  items: DemoItem[];
};

export function DemoGrid({ items }: DemoGridProps) {
  const { lang } = useLang();
  const gridRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();
  const itemSignature = useMemo(() => items.map((i) => i.id).join(","), [items]);

  useLayoutEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl || !canAnimate || items.length === 0) return;

    const cards = gridEl.querySelectorAll<HTMLElement>("[data-demo-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
        },
      );
    }, gridRef);

    return () => {
      ctx.revert();
    };
  }, [itemSignature, items.length, canAnimate]);

  if (items.length === 0) {
    return (
      <Card className="border-av-border bg-editorial-paper/60 text-center">
        <p className="text-lg font-semibold text-av-ink">
          {lang === "id"
            ? "Tidak ada demo yang cocok"
            : "No matching demos found"}
        </p>
        <p className="mt-2 text-sm text-av-secondary">
          {lang === "id"
            ? "Coba ubah filter kategori atau kata kunci pencarian Anda."
            : "Try adjusting the category filter or your search keywords."}
        </p>
      </Card>
    );
  }

  return (
    <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <DemoCard key={item.id} item={item} />
      ))}
    </div>
  );
}

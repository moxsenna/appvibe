import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { buildWhatsAppUrl, getServiceMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ScrollTrigger, useMotionCapabilities } from "@/lib/motion";
import { useLang } from "@/i18n/use-lang";
import { useDict } from "@/i18n/use-dict";

function resolveServiceIdFromHash(hash: string): string | null {
  if (!hash.startsWith("#layanan-")) return null;
  const targetId = hash.slice("#layanan-".length);
  return services.some((s) => s.id === targetId) ? targetId : null;
}

export function ServicesDetailAccordion() {
  const { lang } = useLang();
  const dict = useDict();
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();
  const { reducedMotion } = useMotionCapabilities();

  const [activeId, setActiveId] = useState<string | null>(
    () => resolveServiceIdFromHash(location.hash) ?? services[0]?.id ?? null,
  );
  const [instantSwitch, setInstantSwitch] = useState(false);

  useLayoutEffect(() => {
    const hashTarget = resolveServiceIdFromHash(location.hash);
    if (!hashTarget) return;
    setInstantSwitch(true);
    setActiveId(hashTarget);
  }, [location.hash]);

  useEffect(() => {
    if (!instantSwitch) return;
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      setInstantSwitch(false);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [instantSwitch]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const hashTarget = resolveServiceIdFromHash(hash);
      if (!hashTarget) return;
      setInstantSwitch(true);
      setActiveId(hashTarget);
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        scrollTo(hash, { offset: -76, immediate: reducedMotion });
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [scrollTo, reducedMotion]);

  return (
    <section
      id="layanan-detail"
      className="scroll-mt-20 border-t border-av-border bg-av-surface"
    >
      <Container className="py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="av-eyebrow text-teal-ink">
            {dict.pages.services.detail.eyebrow}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {dict.pages.services.detail.title}
          </KineticText>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-av-text">
            {dict.pages.services.detail.subtitle}
          </p>
        </div>

        <div className="mt-10 max-w-4xl space-y-3">
          {services.map((service, index) => {
            const isActive = activeId === service.id;
            const waUrl = buildWhatsAppUrl(
              getServiceMessage(lang, service.title[lang]),
            );
            return (
              <div
                key={service.id}
                id={`layanan-${service.id}`}
                className={cn(
                  "scroll-mt-24 rounded-xl border transition-colors duration-200",
                  isActive
                    ? "border-petrol/45 bg-editorial-paper/55 shadow-card"
                    : "border-av-border bg-av-surface hover:border-petrol/30",
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    setInstantSwitch(false);
                    setActiveId(isActive ? null : service.id);
                  }}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-6"
                  aria-expanded={isActive}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold transition-colors",
                      isActive
                        ? "bg-obsidian text-mint-glow"
                        : "border border-av-border bg-av-canvas text-av-secondary",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-onest text-base font-bold text-av-ink sm:text-lg">
                      {service.title[lang]}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-av-secondary">
                      {service.shortDescription[lang]}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-av-muted transition-transform duration-200",
                      isActive && "rotate-180 text-petrol",
                    )}
                    aria-hidden
                  />
                </button>
                <div
                  className={cn(
                    "grid",
                    instantSwitch ? "transition-none" : "transition-all duration-300",
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-6 border-t border-av-border-soft px-5 pb-6 pt-5 sm:px-6 sm:pl-20">
                      <p className="max-w-[64ch] text-[15px] leading-relaxed text-av-text">
                        {service.description[lang]}
                      </p>
                      <div className="grid gap-6 sm:grid-cols-3">
                        <DetailColumn
                          title={dict.pages.services.detail.idealForLabel}
                          items={service.idealFor[lang]}
                        />
                        <DetailColumn
                          title={dict.pages.services.detail.featuresLabel}
                          items={service.features[lang]}
                        />
                        <DetailColumn
                          title={dict.pages.services.detail.deliverablesLabel}
                          items={service.deliverables[lang]}
                        />
                      </div>
                      <div className="pt-2">
                        <Button
                          href={waUrl}
                          size="sm"
                          data-cursor="cta"
                          onClick={() =>
                            trackEvent("cta_whatsapp_click", {
                              location: "services_detail_accordion",
                              service: service.id,
                            })
                          }
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden />
                          {service.ctaLabel[lang]}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function DetailColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-av-border-soft bg-av-surface p-4">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-petrol">
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm leading-relaxed text-av-secondary"
          >
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { KineticText } from "@/components/motion/KineticText";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useLang } from "@/i18n/use-lang";
import { useDict } from "@/i18n/use-dict";
import { homeCapabilities } from "@/data/home";
import { pick } from "@/i18n/localized";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

export function ServicesOverview() {
  const { lang } = useLang();
  const dict = useDict();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const { canAnimate, reducedMotion } = useMotionCapabilities();

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    anchor: string,
  ) => {
    event.preventDefault();
    const hash = `#${anchor}`;
    if (location.hash === hash) {
      scrollTo(hash, { offset: -76, immediate: reducedMotion });
      return;
    }
    navigate({ hash });
  };

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || !canAnimate) return;

    ensureMotionPlugins();
    const rows = el.querySelectorAll<HTMLElement>("[data-cap-row]");
    if (rows.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.045,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate]);

  return (
    <section className="bg-av-surface">
      <Container className="py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="av-eyebrow text-av-signal">
            {dict.pages.services.overview.eyebrow}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {dict.pages.services.overview.title}
          </KineticText>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-av-text">
            {dict.pages.services.overview.subtitle}
          </p>
        </div>

        <div ref={containerRef} className="mt-12 grid gap-10 lg:grid-cols-2">
          {homeCapabilities.map((group, groupIdx) => (
            <div
              key={pick(group.group, lang)}
              className="rounded-xl border border-av-border bg-editorial-paper/65 p-5 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-av-border pb-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-petrol">
                  {pick(group.group, lang)}
                </p>
                <span className="font-mono text-[11px] text-av-signal">
                  0{groupIdx + 1}
                </span>
              </div>
              <ol className="mt-2 divide-y divide-av-border-soft">
                {group.items.map((cap) => (
                  <li key={cap.index} data-cap-row="">
                    <a
                      href={`#${cap.anchor}`}
                      onClick={(e) => handleAnchorClick(e, cap.anchor)}
                      data-cursor="view"
                      className="group -mx-2 grid gap-1.5 rounded-lg px-2 py-4 transition-colors hover:bg-av-surface sm:grid-cols-[44px_1fr_24px] sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono text-xs font-semibold text-av-signal">
                        {cap.index}
                      </span>
                      <div>
                        <span className="block text-[15px] font-semibold text-av-ink transition-colors group-hover:text-petrol">
                          {pick(cap.name, lang)}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-av-secondary">
                          {pick(cap.desc, lang)}
                        </span>
                      </div>
                      <ArrowRight
                        aria-hidden
                        className="hidden h-4 w-4 text-av-muted transition-transform group-hover:translate-x-1 group-hover:text-petrol sm:block"
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

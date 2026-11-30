import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { KineticText } from "@/components/motion/KineticText";
import { resolveRoute } from "@/lib/routes";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  breadcrumbs?: Crumb[];
  variant?: "obsidian" | "light";
  className?: string;
};

function inferPageHeroVariant(pathname: string): "obsidian" | "light" {
  const resolved = resolveRoute(pathname);
  if (resolved?.key === "blog" || resolved?.key === "uses") {
    return "light";
  }
  return "obsidian";
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  actions,
  aside,
  breadcrumbs,
  variant,
  className,
}: PageHeroProps) {
  const location = useLocation();
  const resolvedVariant = variant ?? inferPageHeroVariant(location.pathname);
  const isObsidian = resolvedVariant === "obsidian";

  return (
    <section
      data-surface={isObsidian ? "obsidian" : "light"}
      className={cn(
        "relative overflow-x-clip border-b",
        isObsidian
          ? "border-mint-glow/15 bg-obsidian-radial text-[#F1F9F7]"
          : "border-av-border bg-av-canvas text-av-ink",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          isObsidian ? "bg-arch-grid opacity-80" : "bg-arch-grid-light opacity-60",
        )}
      />

      {isObsidian && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[520px] rounded-full bg-mint-glow/[0.11] blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/4 h-[240px] w-[420px] rounded-full bg-mint-rim/[0.06] blur-[100px]"
          />
        </>
      )}

      <Container className="relative z-10 pb-12 pt-11 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div
            className={cn(
              "mb-5",
              isObsidian &&
                "[&_a]:text-[#A8C9C3] [&_a:hover]:text-mint-glow [&_span[aria-current='page']]:text-[#F1F9F7] [&_span[aria-hidden]]:text-mint-glow/40",
            )}
          >
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        <div
          className={cn(
            aside
              ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,380px)] lg:items-end"
              : "max-w-3xl",
          )}
        >
          <div className={cn(aside && "max-w-3xl")}>
            {eyebrow && (
              <p
                className={cn(
                  "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
                  isObsidian ? "text-mint-glow" : "text-av-signal",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    isObsidian
                      ? "bg-mint-rim shadow-[0_0_10px_rgba(94,234,212,0.85)]"
                      : "bg-av-signal",
                  )}
                />
                {eyebrow}
              </p>
            )}

            <KineticText
              as="h1"
              immediate
              splitBy="words"
              className={`${cn(
                "mt-4 [text-wrap:balance]",
                isObsidian
                  ? "font-onest font-bold tracking-[-0.03em] text-[#F1F9F7]"
                  : "font-display font-normal tracking-tight text-av-ink",
              )} text-display-lg`}
            >
              {title}
            </KineticText>

            <p
              className={cn(
                "mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg",
                isObsidian ? "text-[#A8C9C3]" : "text-av-text",
              )}
            >
              {description}
            </p>

            {actions && <div className="mt-8">{actions}</div>}
            {children && (
              <div className={actions ? "mt-6" : "mt-8"}>{children}</div>
            )}
          </div>

          {aside && <div className="min-w-0">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}

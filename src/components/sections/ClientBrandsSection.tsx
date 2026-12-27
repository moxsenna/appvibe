import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { clientBrands, clientBrandsCopy, type ClientBrand } from "@/data/clientBrands";
import { pick } from "@/i18n/localized";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

export interface ClientBrandsMarqueeProps {
  /** Surface context: "light" blends on white/paper sections; "obsidian" on dark sections. */
  surface?: "light" | "obsidian";
  /** Optional className on the outer wrapper. */
  className?: string;
}

const ROW_ONE = clientBrands.slice(0, 5);
const ROW_TWO = clientBrands.slice(5);

function MarqueeRow({
  brands,
  reverse = false,
  isDark,
  lang,
}: {
  brands: ClientBrand[];
  reverse?: boolean;
  isDark: boolean;
  lang: "id" | "en";
}) {
  // Repeat each slice twice per track-half so even 4-item rows span past wide desktop screens seamlessly.
  const halfSet = [0, 1].flatMap((repIdx) =>
    brands.map((brand) => ({ brand, repIdx })),
  );

  return (
    <div className="relative overflow-hidden py-1">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16",
          isDark
            ? "bg-gradient-to-r from-[#0D1116] via-[#0D1116]/75 to-transparent"
            : "bg-gradient-to-r from-white via-white/80 to-transparent",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16",
          isDark
            ? "bg-gradient-to-l from-[#0D1116] via-[#0D1116]/75 to-transparent"
            : "bg-gradient-to-l from-white via-white/80 to-transparent",
        )}
      />

      <div
        className={cn(
          "client-marquee-track",
          reverse && "client-marquee-track--reverse",
        )}
      >
        {[0, 1].map((dupIdx) => (
          <ul
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            role="list"
            className={cn(
              "flex shrink-0 items-stretch gap-3.5 pr-3.5 sm:gap-4 sm:pr-4",
              dupIdx === 1 && "motion-reduce:hidden",
            )}
          >
            {halfSet.map(({ brand, repIdx }) => (
              <li
                key={`${dupIdx}-${repIdx}-${brand.id}`}
                className={cn(
                  "shrink-0",
                  repIdx === 1 && "motion-reduce:hidden",
                )}
              >
                <div
                  className={cn(
                    "flex w-[166px] flex-col justify-between rounded-[2px] border p-2.5 transition-colors sm:w-[186px]",
                    isDark
                      ? "border-mint-rim/22 bg-[#131A22]/90"
                      : "border-[#1F3F47]/15 bg-[#F6F7F8]",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-16 items-center justify-center rounded-[2px] border bg-white px-3.5 py-2 sm:h-[72px]",
                      isDark ? "border-white/90" : "border-[#1F3F47]/12",
                    )}
                  >
                    <img
                      src={brand.logo}
                      alt={
                        dupIdx === 0 && repIdx === 0
                          ? pick(brand.alt, lang)
                          : ""
                      }
                      width={brand.width}
                      height={brand.height}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className={cn(
                        "w-auto select-none object-contain",
                        brand.wide
                          ? "max-h-7 max-w-[90%] sm:max-h-8"
                          : "max-h-11 max-w-[85%] sm:max-h-12",
                      )}
                    />
                  </div>
                  <p
                    className={cn(
                      "mt-2 truncate px-0.5 text-center font-onest text-[11px] font-semibold tracking-tight",
                      isDark ? "text-[#E4EDF2]" : "text-[#12161B]",
                    )}
                    title={brand.name}
                  >
                    {brand.name}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/**
 * Dual-row continuous counter-scrolling marquee showcasing all verified client & partner logos.
 */
export function ClientBrandsMarquee({
  surface = "light",
  className,
}: ClientBrandsMarqueeProps) {
  const { lang } = useLang();
  const isDark = surface === "obsidian";

  return (
    <div
      className={cn("w-full", className)}
      aria-label={pick(clientBrandsCopy.title, lang)}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p
          className={cn(
            "flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.13em]",
            isDark ? "text-mint-glow" : "text-[#2F5F68]",
          )}
        >
          <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{pick(clientBrandsCopy.title, lang).replace(/\.$/, "")}</span>
        </p>
        <span
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.12em]",
            isDark ? "text-[#94A8B3]" : "text-[#3A3F45]",
          )}
        >
          {pick(clientBrandsCopy.counterLabel, lang)}
        </span>
      </div>

      <div className="space-y-3">
        <MarqueeRow brands={ROW_ONE} isDark={isDark} lang={lang} />
        <MarqueeRow brands={ROW_TWO} reverse isDark={isDark} lang={lang} />
      </div>
    </div>
  );
}

export interface ClientBrandsSectionProps {
  /** Surface variant chosen to alternate cleanly with neighboring sections. */
  surface?: "obsidian" | "light";
  /** Optional HTML anchor id for deep linking. */
  id?: string;
}

export function ClientBrandsSection({
  surface = "light",
  id = "klien",
}: ClientBrandsSectionProps) {
  const { lang } = useLang();
  const isDark = surface === "obsidian";

  return (
    <section
      id={id}
      data-surface={isDark ? "obsidian" : undefined}
      aria-labelledby={`${id}-brands-heading`}
      className={cn(
        "relative scroll-mt-28 overflow-x-clip border-t",
        isDark
          ? "bg-arch-grid border-mint-rim/18 bg-obsidian text-[#F6F7F8]"
          : "border-[#1F3F47]/14 bg-white text-[#12161B]",
      )}
    >
      <Container className="relative z-10 py-14 lg:py-20">
        <div className="mb-8 max-w-3xl">
          <p
            className={cn(
              "font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
              isDark ? "text-mint-rim" : "text-teal-ink",
            )}
          >
            {pick(clientBrandsCopy.eyebrow, lang)}
          </p>
          <h2
            id={`${id}-brands-heading`}
            className={cn(
              "mt-2 font-onest text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em]",
              isDark ? "text-[#F6F7F8]" : "text-[#12161B]",
            )}
          >
            {pick(clientBrandsCopy.title, lang)}
          </h2>
          <p
            className={cn(
              "mt-3 max-w-[60ch] text-sm leading-relaxed sm:text-base",
              isDark ? "text-[#CBD5DC]" : "text-[#3A3F45]",
            )}
          >
            {pick(clientBrandsCopy.subtitle, lang)}
          </p>
        </div>

        <ClientBrandsMarquee surface={surface} />
      </Container>
    </section>
  );
}

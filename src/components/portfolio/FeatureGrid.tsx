import { Check } from "lucide-react";
import type { PortfolioItem } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

type FeatureGridProps = {
  item: PortfolioItem;
};

/** Splits a `"Lead: detail"` item into a short heading and body when appropriate. */
export function splitLeadText(text: string): { lead?: string; body: string } {
  const colonIdx = text.indexOf(": ");
  if (colonIdx < 4 || colonIdx > 48) {
    return { body: text };
  }
  const prefix = text.slice(0, colonIdx).trim();
  if (/^\d+$/.test(prefix) || prefix.includes("://") || /https?$/i.test(prefix)) {
    return { body: text };
  }
  const body = text.slice(colonIdx + 2).trim();
  return body ? { lead: prefix, body } : { body: text };
}

export function FeatureGrid({ item }: FeatureGridProps) {
  const { lang } = useLang();
  const features = item.features[lang];
  const [highlight, ...rest] = features;
  const parsedHighlight = highlight ? splitLeadText(highlight) : null;

  return (
    <section className="border-t border-av-border bg-editorial-paper">
      <Container className="py-14 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={lang === "id" ? "Yang dibangun" : "What was built"}
            title={
              lang === "id"
                ? "Komponen penting untuk kebutuhan bisnis ini"
                : "Key pieces built for this business need"
            }
          />
          {features.length > 8 && (
            <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-petrol/20 bg-av-surface px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-petrol">
              {features.length} {lang === "id" ? "modul & kapabilitas" : "modules & capabilities"}
            </span>
          )}
        </div>
        {parsedHighlight && (
          <Reveal>
            <div
              data-surface="obsidian"
              className="mt-8 rounded-xl border border-mint-rim/20 bg-obsidian p-6 text-[#F6F7F8] shadow-card sm:p-8"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mint-glow">
                {lang === "id" ? "Sorotan Arsitektur" : "Core Highlight"}
              </p>
              {parsedHighlight.lead ? (
                <div className="mt-2 max-w-[64ch]">
                  <p className="font-onest text-lg font-semibold leading-snug tracking-tight text-[#F6F7F8] sm:text-xl lg:text-[1.35rem]">
                    {parsedHighlight.lead}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5DC] sm:text-base">
                    {parsedHighlight.body}
                  </p>
                </div>
              ) : (
                <p className="mt-2 max-w-[64ch] font-onest text-lg font-semibold leading-snug tracking-tight text-[#F6F7F8] sm:text-xl lg:text-[1.35rem]">
                  {parsedHighlight.body}
                </p>
              )}
            </div>
          </Reveal>
        )}
        <Reveal delay={100}>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {rest.map((feature, idx, arr) => {
              const parsed = splitLeadText(feature);
              const isLastOdd = arr.length % 2 === 1 && idx === arr.length - 1;
              return (
                <li
                  key={`${idx}-${feature.slice(0, 32)}`}
                  className={cn(
                    "flex items-start gap-3.5 rounded-lg border border-av-border bg-av-surface p-4 transition-colors hover:border-petrol/40 sm:p-5",
                    isLastOdd && "sm:col-span-2",
                  )}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-editorial-paper text-teal-ink">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-av-secondary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {parsed.lead ? (
                      <>
                        <p className="mt-0.5 font-onest text-[15px] font-semibold leading-snug text-av-ink break-words">
                          {parsed.lead}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-av-text break-words">
                          {parsed.body}
                        </p>
                      </>
                    ) : (
                      <p className="mt-0.5 text-sm leading-relaxed text-av-text break-words">
                        {parsed.body}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

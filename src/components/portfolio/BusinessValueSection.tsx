import type { PortfolioItem } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { splitLeadText } from "@/components/portfolio/FeatureGrid";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

type BusinessValueSectionProps = {
  item: PortfolioItem;
};

export function BusinessValueSection({ item }: BusinessValueSectionProps) {
  const { lang } = useLang();
  const isClient = item.slug === "digicubes-sr12";
  const values = item.businessValue[lang];
  const highlights = item.mockDataHighlights[lang];
  const useTwoColValues = values.length > 6;

  return (
    <section className="border-t border-av-border bg-av-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeader
          eyebrow={lang === "id" ? "Nilai bisnis" : "Business value"}
          title={
            lang === "id"
              ? "Dampak yang realistis untuk bisnis seperti ini"
              : "Realistic impact for a business like this"
          }
        />
        {useTwoColValues ? (
          <ol className="mt-8 grid max-w-5xl gap-px overflow-hidden rounded-xl border border-av-border bg-av-border-soft sm:grid-cols-2">
            {values.map((value, index, arr) => {
              const parsed = splitLeadText(value);
              const isLastOdd =
                arr.length % 2 === 1 && index === arr.length - 1;
              return (
                <li
                  key={`${index}-${value.slice(0, 32)}`}
                  className={cn(
                    "flex flex-col gap-2 bg-editorial-paper/45 p-5 sm:p-6",
                    isLastOdd && "sm:col-span-2",
                  )}
                >
                  <span className="font-mono text-xs font-semibold text-av-signal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {parsed.lead ? (
                    <div className="min-w-0">
                      <p className="font-onest text-[15px] font-semibold leading-snug text-av-ink break-words">
                        {parsed.lead}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-av-text break-words">
                        {parsed.body}
                      </p>
                    </div>
                  ) : (
                    <p className="min-w-0 text-[15px] leading-relaxed text-av-text break-words">
                      {parsed.body}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        ) : (
          <ol className="mt-8 max-w-4xl divide-y divide-av-border-soft rounded-xl border border-av-border bg-editorial-paper/45 px-6">
            {values.map((value, index) => {
              const parsed = splitLeadText(value);
              return (
                <li
                  key={`${index}-${value.slice(0, 32)}`}
                  className="grid gap-1 py-5 sm:grid-cols-[56px_1fr] sm:gap-4"
                >
                  <span className="font-mono text-xs font-semibold text-av-signal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {parsed.lead ? (
                    <div className="min-w-0 max-w-[62ch]">
                      <p className="font-onest text-[15px] font-semibold leading-snug text-av-ink break-words">
                        {parsed.lead}
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-av-text break-words">
                        {parsed.body}
                      </p>
                    </div>
                  ) : (
                    <p className="min-w-0 max-w-[62ch] text-[15px] leading-relaxed text-av-text break-words">
                      {parsed.body}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        )}

        <div className="mt-14">
          <SectionHeader
            eyebrow={
              isClient
                ? lang === "id"
                  ? "Spesifikasi produksi"
                  : "Production spec"
                : lang === "id"
                  ? "Data contoh"
                  : "Sample data"
            }
            title={
              isClient
                ? lang === "id"
                  ? "Arsitektur & cakupan sistem nyata"
                  : "Live architecture & system scope"
                : lang === "id"
                  ? "Spesifikasi isi demo"
                  : "Demo content spec"
            }
            description={
              isClient
                ? lang === "id"
                  ? "Ringkasan teknis terverifikasi dari implementasi produksi di sr12inkubatorbisnis.com."
                  : "Verified technical specifications from the live production platform at sr12inkubatorbisnis.com."
                : lang === "id"
                  ? "Data realistis agar calon klien membayangkan website dengan konten bisnis nyata."
                  : "Realistic data so prospects can picture the site with real business content."
            }
          />
          <Reveal delay={80}>
            <dl
              className={cn(
                "mt-8 grid gap-4 sm:grid-cols-2",
                highlights.length > 5 ? "max-w-5xl" : "max-w-4xl",
              )}
            >
              {highlights.map((highlight, index, arr) => {
                const parsed = splitLeadText(highlight);
                const isLastOdd =
                  arr.length % 2 === 1 && index === arr.length - 1;
                return (
                  <div
                    key={`${index}-${highlight.slice(0, 32)}`}
                    className={cn(
                      "rounded-xl border border-av-border bg-av-canvas p-5 transition-colors hover:border-petrol/40",
                      isLastOdd && "sm:col-span-2",
                    )}
                  >
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-av-signal">
                      SPEC · {String(index + 1).padStart(2, "0")}
                    </dt>
                    {parsed.lead ? (
                      <dd className="mt-2 min-w-0">
                        <span className="block font-onest text-sm font-semibold leading-snug text-av-ink break-words">
                          {parsed.lead}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-av-text break-words">
                          {parsed.body}
                        </span>
                      </dd>
                    ) : (
                      <dd className="mt-2 min-w-0 text-sm leading-relaxed text-av-text break-words">
                        {parsed.body}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

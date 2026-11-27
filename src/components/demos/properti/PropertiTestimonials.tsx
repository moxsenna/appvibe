import { Quote } from "lucide-react";
import { testimonials } from "@/data/demos/properti/testimonials";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const sectionCopy: Record<
  Lang,
  { title: string; disclaimer: string; outcome: string }
> = {
  id: {
    title: "Situasi yang terbantu dengan dokumentasi listing terstruktur",
    disclaimer: "Cerita klien — nama dan detail disesuaikan untuk menjaga privasi.",
    outcome: "Hasil",
  },
  en: {
    title: "Buyer decisions simplified by structured listing monographs",
    disclaimer: "Client stories — names and details adapted to protect privacy.",
    outcome: "Outcome",
  },
};

export function PropertiTestimonials() {
  const { lang } = useLang();
  const copy = sectionCopy[lang];

  return (
    <section className="border-t border-[#E5E0D5] bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D5] pb-6">
          <h2
            style={serifHeadingStyle}
            className="max-w-2xl text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-xs text-[#57534E]">{copy.disclaimer}</p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="flex flex-col border border-[#E5E0D5] bg-[#FAF8F4] p-6 sm:p-7"
            >
              <Quote className="h-5 w-5 text-[#854D0E]" aria-hidden />
              <blockquote
                style={serifHeadingStyle}
                className="mt-4 flex-1 text-xl font-normal leading-relaxed text-[#1C1917] sm:text-2xl"
              >
                &ldquo;{t.quote[lang]}&rdquo;
              </blockquote>

              <p className="mt-5 border-t border-[#E5E0D5] pt-3.5 text-xs font-medium text-[#7C2D12]">
                <span className="font-semibold text-[#1C1917]">{copy.outcome}: </span>
                {t.outcome[lang]}
              </p>

              <footer className="mt-4 flex items-center gap-3 pt-1">
                <span
                  className="flex h-9 w-9 items-center justify-center bg-[#1C1917] text-xs font-semibold text-[#F5F2EC]"
                  aria-hidden
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1C1917]">{t.name}</p>
                  <p className="text-xs text-[#57534E]">{t.role[lang]}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

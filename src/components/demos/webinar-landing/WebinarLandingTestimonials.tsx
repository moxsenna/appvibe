import { CheckCircle2, Info } from "lucide-react";
import { testimonials } from "@/data/demos/webinar-landing/testimonials";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingTestimonials() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.testimonials;

  return (
    <section className="border-b border-[#27272A] bg-[#121216] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
              {copy.title[lang]}
            </h2>
          </div>

          <div className="flex max-w-md items-start gap-2.5 border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-xs text-[#A1A1AA]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#BEF264]" aria-hidden />
            <p>
              <span className="font-semibold text-[#FAFAFA]">
                {copy.disclaimerBold[lang]}
              </span>{" "}
              {copy.disclaimerBody[lang]}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] sm:grid-cols-2">
          {testimonials.map((t) => (
            <article
              key={t.name[lang]}
              className="flex flex-col justify-between bg-[#09090B] p-6 sm:p-7"
            >
              <div>
                <blockquote className="text-sm leading-relaxed text-[#FAFAFA] sm:text-base">
                  &ldquo;{t.quote[lang]}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-2 border border-[#27272A] bg-[#121216] px-3.5 py-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#BEF264]"
                    aria-hidden
                  />
                  <span className="text-xs font-semibold text-[#BEF264]">
                    {t.outcome[lang]}
                  </span>
                </div>
              </div>

              <footer className="mt-6 flex items-center gap-3 border-t border-[#27272A] pt-4">
                <span
                  className="sp-mono flex h-9 w-9 shrink-0 items-center justify-center bg-[#BEF264] text-xs font-bold text-[#09090B]"
                  aria-hidden
                >
                  {t.name[lang]
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#FAFAFA]">
                    {t.name[lang]}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">{t.role[lang]}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

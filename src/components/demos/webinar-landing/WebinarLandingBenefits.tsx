import { Check } from "lucide-react";
import { benefits } from "@/data/demos/webinar-landing/benefits";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingBenefits() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.benefits;

  return (
    <section className="border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
              {copy.title[lang]}
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {copy.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.title[lang]}
              className="flex flex-col justify-between bg-[#121216] p-6"
            >
              <div>
                <h3 className="sp-display text-lg font-bold leading-snug text-[#FAFAFA]">
                  {benefit.title[lang]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {benefit.description[lang]}
                </p>
              </div>
              <div className="mt-6 flex items-start gap-2.5 border border-[#27272A] bg-[#09090B] px-3.5 py-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#BEF264]"
                  aria-hidden
                />
                <p className="text-xs font-medium leading-snug text-[#FAFAFA]">
                  {benefit.bringHome[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

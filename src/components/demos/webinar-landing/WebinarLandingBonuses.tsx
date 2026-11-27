import { Download } from "lucide-react";
import { bonuses } from "@/data/demos/webinar-landing/bonuses";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingBonuses() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.bonuses;

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#121216] py-16 sm:py-20">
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

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] sm:grid-cols-2">
          {bonuses.map((bonus) => (
            <article
              key={bonus.title[lang]}
              className="flex flex-col justify-between bg-[#09090B] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#27272A] bg-[#121216] text-[#BEF264]">
                    <Download className="h-4 w-4" aria-hidden />
                  </span>
                  {bonus.highlight && (
                    <span className="bg-[#BEF264] px-2.5 py-0.5 text-[11px] font-bold text-[#09090B]">
                      {bonus.highlight[lang]}
                    </span>
                  )}
                </div>

                <h3 className="sp-display mt-4 text-lg font-bold text-[#FAFAFA]">
                  {bonus.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {bonus.description[lang]}
                </p>
              </div>

              <div className="mt-5 border-t border-[#27272A] pt-3">
                <span className="sp-mono text-xs text-[#BEF264]">
                  {bonus.format[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

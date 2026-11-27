import { ArrowUpRight } from "lucide-react";
import { whoIsThisFor } from "@/data/demos/webinar-landing/whoIsThisFor";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingWhoIsThisFor() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.whoIsThisFor;

  return (
    <section className="border-b border-[#27272A] bg-[#121216] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
            {copy.title[lang]}
          </h2>
        </div>

        <div className="mt-10 grid gap-px border border-[#27272A] bg-[#27272A] sm:grid-cols-2">
          {whoIsThisFor.map((persona) => (
            <article
              key={persona.title[lang]}
              className="flex flex-col justify-between bg-[#09090B] p-6 transition-colors hover:bg-[#121216] sm:p-7"
            >
              <div>
                <h3 className="sp-display text-lg font-bold leading-snug text-[#FAFAFA]">
                  {persona.title[lang]}
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#A1A1AA]">
                  {persona.description[lang]}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#27272A] pt-3 text-xs">
                <span className="font-medium text-[#BEF264]">
                  {persona.focus[lang]}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#A1A1AA]"
                  aria-hidden
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

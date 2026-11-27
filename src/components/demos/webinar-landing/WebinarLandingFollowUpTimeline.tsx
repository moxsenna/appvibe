import { Check } from "lucide-react";
import { followUpSteps } from "@/data/demos/webinar-landing/followUp";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingFollowUpTimeline() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.followUp;

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#121216] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
            {copy.title[lang]}
          </h2>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {copy.subtitle[lang]}
          </p>
        </div>

        <ol className="mt-10 divide-y divide-[#27272A] border border-[#27272A] bg-[#09090B]">
          {followUpSteps.map((step) => (
            <li
              key={step.number}
              className="grid gap-4 p-5 sm:grid-cols-12 sm:items-center sm:p-6"
            >
              <div className="flex items-center gap-3 sm:col-span-4">
                <span className="sp-mono flex h-9 w-9 shrink-0 items-center justify-center border border-[#27272A] bg-[#121216] text-xs font-bold text-[#BEF264]">
                  {step.number}
                </span>
                <span className="sp-mono text-xs text-[#BEF264]">
                  {step.timing[lang]}
                </span>
              </div>

              <div className="sm:col-span-7">
                <h3 className="sp-display text-base font-bold text-[#FAFAFA]">
                  {step.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {step.description[lang]}
                </p>
              </div>

              <div className="hidden justify-end sm:col-span-1 sm:flex">
                <Check className="h-4 w-4 text-[#BEF264]" aria-hidden />
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

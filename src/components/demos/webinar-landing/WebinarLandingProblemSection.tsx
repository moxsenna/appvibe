import { AlertCircle } from "lucide-react";
import { problems } from "@/data/demos/webinar-landing/problems";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingProblemSection() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.problems;

  return (
    <section className="border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl lg:text-4xl text-balance">
                {copy.title[lang]}
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {copy.subtitle[lang]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#27272A] border border-[#27272A] bg-[#121216]">
              {problems.map((p) => (
                <li
                  key={p.title[lang]}
                  className="p-5 transition-colors hover:bg-[#18181E] sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#BEF264]"
                        aria-hidden
                      />
                      <h3 className="sp-display text-base font-semibold leading-snug text-[#FAFAFA] sm:text-lg">
                        {p.title[lang]}
                      </h3>
                    </div>
                    <span className="sp-mono shrink-0 border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-[11px] font-medium text-[#BEF264]">
                      {p.metric[lang]}
                    </span>
                  </div>
                  <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#A1A1AA]">
                    {p.description[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

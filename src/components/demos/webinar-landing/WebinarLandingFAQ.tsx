import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/demos/webinar-landing/faq";
import { webinarLandingCopy } from "@/data/demos/webinar-landing/copy";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export function WebinarLandingFAQ() {
  const { lang } = useLang();
  const copy = webinarLandingCopy.faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="sp-stage-enter border-b border-[#27272A] bg-[#09090B] py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="sp-display text-2xl font-bold leading-tight text-[#FAFAFA] sm:text-3xl text-balance">
              {copy.title[lang]}
            </h2>
            <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {copy.subtitle[lang]}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#27272A] border border-[#27272A] bg-[#121216]">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={faq.question[lang]}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#18181E] sm:px-6 sm:py-5"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={cn(
                          "sp-display text-sm font-semibold sm:text-base",
                          isOpen ? "text-[#BEF264]" : "text-[#FAFAFA]",
                        )}
                      >
                        {faq.question[lang]}
                      </span>
                      <Plus
                        className={cn(
                          "h-5 w-5 shrink-0 text-[#BEF264] transition-transform duration-200",
                          isOpen && "rotate-45",
                        )}
                        aria-hidden
                      />
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-300",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[68ch] px-5 pb-5 text-sm leading-relaxed text-[#A1A1AA] sm:px-6 sm:pb-6 sm:text-base">
                          {faq.answer[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

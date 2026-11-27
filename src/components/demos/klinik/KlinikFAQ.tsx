import { useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { CLINIC_FAQ } from "@/data/demos/clinic";
import { klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function KlinikFAQ() {
  const { lang } = useLang();
  const section = klinikCopy.faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-t border-[#E4DDD2] bg-[#E6EFE9]/55 py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              style={SERIF_STYLE}
              className="text-balance text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1F2421]"
            >
              {pick(section.title, lang)}
            </h2>
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D8C5B4] bg-[#FBF8F3] p-4 text-xs leading-relaxed text-[#465049] sm:text-sm">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9B2C3B]"
                aria-hidden
              />
              <p>{pick(section.alertFull, lang)}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E4DDD2] overflow-hidden rounded-2xl border border-[#E4DDD2] bg-white">
              {CLINIC_FAQ.map((faq, idx) => {
                const isOpen = openIdx === idx;
                const question = pick(faq.question, lang);
                return (
                  <div key={question}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FBF8F3] sm:px-6 sm:py-5"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-semibold text-[#1F2421] sm:text-base">
                        {question}
                      </span>
                      <Plus
                        className={cn(
                          "h-5 w-5 shrink-0 text-[#9B2C3B] transition-transform duration-200",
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
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#465049] sm:px-6 sm:pb-6">
                          {pick(faq.answer, lang)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

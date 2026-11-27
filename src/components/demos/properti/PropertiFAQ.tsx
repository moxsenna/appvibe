import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/demos/properti/faq";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const sectionCopy: Record<Lang, { title: string }> = {
  id: {
    title: "Hal yang biasanya ditanyakan calon pembeli",
  },
  en: {
    title: "What prospective buyers usually ask",
  },
};

export function PropertiFAQ() {
  const { lang } = useLang();
  const copy = sectionCopy[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-t border-[#E5E0D5] bg-white py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
          >
            {copy.title}
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-3xl divide-y divide-[#E5E0D5] border-y border-[#E5E0D5]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question.id}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#7C2D12]"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-[#1C1917] sm:text-base">
                    {faq.question[lang]}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-[#7C2D12] transition-transform duration-200",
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
                    <p className="pb-5 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                      {faq.answer[lang]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

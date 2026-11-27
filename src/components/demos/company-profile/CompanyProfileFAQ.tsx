import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/demos/company-profile/faq";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Pertanyaan yang lazim ditanyakan direksi sebelum memulai",
    subtitle:
      "Belum menemukan jawaban yang spesifik? Hubungi kami melalui WhatsApp — tim merespons maksimal dalam 1×24 jam kerja.",
  },
  en: {
    title: "Questions leadership teams typically ask before starting",
    subtitle:
      "Need specifics for your organization? Message us on WhatsApp — we reply within one business day.",
  },
} as const;

/**
 * Hairline-ruled FAQ accordion on warm stone.
 */
export function CompanyProfileFAQ() {
  const { lang } = useLang();
  const t = copy[lang];
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#D6D3C9] border-y border-[#111315] bg-white lg:col-span-7">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF9F6] sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-normal text-[#111315] sm:text-lg">
                      {faq.question[lang]}
                    </span>
                    <Plus
                      className={cn(
                        "h-4 w-4 shrink-0 text-[#065F46] transition-transform duration-200",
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
                      <p className="px-5 pb-5 text-sm leading-relaxed text-[#2F343A] sm:px-6 sm:pb-6">
                        {faq.answer[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

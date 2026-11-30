import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { KineticText } from "@/components/motion/KineticText";
import { TextScramble } from "@/components/motion/TextScramble";
import { Container } from "@/components/ui/Container";
import { faqItems } from "@/data/faq";
import { useDict } from "@/i18n/use-dict";
import { useLang } from "@/i18n/use-lang";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { playUiClick } from "@/lib/sound";
import { buildWhatsAppUrl, getHomeConsultationMessage } from "@/lib/whatsapp";

export function FAQSection() {
  const { lang } = useLang();
  const dict = useDict();
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const isId = lang === "id";

  return (
    <section
      id="faq"
      className="scroll-mt-28 border-t border-[#102B2E]/14 bg-[#F4FAF8] text-[#102B2E]"
      aria-labelledby="faq-section-title"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A7065]">
              <TextScramble text={dict.pages.home.faq.eyebrow} trigger="inview" />
            </p>
            <h2
              id="faq-section-title"
              className="mt-2 py-0.5 font-onest text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[#102B2E]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {dict.pages.home.faq.title}
              </KineticText>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#365C59]">
              {dict.pages.home.faq.subtitle}
            </p>

            <div className="mt-7 rounded-[2px] border border-[#102B2E]/18 bg-white px-5 py-4">
              <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1A7065]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#1A7065]" aria-hidden="true" />
                {isId ? "DISKUSI LANGSUNG" : "DIRECT CONSULTATION"}
              </p>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[#365C59]">
                {isId
                  ? "Ada pertanyaan spesifik soal workflow atau integrasi bisnis Anda?"
                  : "Have a specific question about your business workflow or integration?"}
              </p>
              <a
                href={buildWhatsAppUrl(getHomeConsultationMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="cta"
                onClick={() => {
                  playUiClick();
                  trackEvent("cta_whatsapp_click", { location: "faq_sidebar" });
                }}
                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#102B2E]/40 pb-0.5 text-sm font-bold text-[#102B2E] transition-colors hover:border-[#1A7065] hover:text-[#1A7065]"
              >
                {isId ? "Tanya langsung via WhatsApp" : "Ask directly on WhatsApp"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#102B2E]/14 border-y border-[#102B2E]/18 bg-white">
              {faqItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "relative transition-colors duration-200",
                      isOpen ? "bg-white" : "bg-[#FAFDFC] hover:bg-white",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 left-0 top-0 w-[2px] bg-[#1A7065] transition-transform duration-300 origin-top",
                        isOpen ? "scale-y-100" : "scale-y-0",
                      )}
                    />

                    <button
                      type="button"
                      className="flex min-h-[62px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        playUiClick();
                        setOpenId(isOpen ? null : item.id);
                      }}
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={cn(
                            "mt-0.5 font-mono text-xs font-semibold tabular-nums transition-colors",
                            isOpen ? "text-[#102B2E]" : "text-[#1A7065]",
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] font-semibold leading-snug text-[#102B2E] sm:text-base">
                          {item.question[lang]}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border transition-colors",
                          isOpen
                            ? "border-[#102B2E] bg-[#102B2E] text-[#BAF6E8]"
                            : "border-[#102B2E]/16 bg-transparent text-[#365C59]",
                        )}
                        aria-hidden="true"
                      >
                        <Plus
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none",
                            isOpen && "rotate-45",
                          )}
                        />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-hidden={!isOpen}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                        isOpen
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[66ch] pb-5 pl-12 pr-6 text-sm leading-relaxed text-[#365C59] sm:pl-14">
                          {item.answer[lang]}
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

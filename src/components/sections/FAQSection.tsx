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

/** Questions that decide whether someone gets in touch; the rest sits behind "see all". */
const FEATURED = ["harga", "durasi", "revisi", "garansi", "materi"];
const featuredItems = FEATURED.flatMap((id) => faqItems.filter((item) => item.id === id));
const orderedItems = [...featuredItems, ...faqItems.filter((item) => !FEATURED.includes(item.id))];

export function FAQSection() {
  const { lang } = useLang();
  const dict = useDict();
  const [openId, setOpenId] = useState<string | null>(orderedItems[0]?.id ?? null);
  const [showAll, setShowAll] = useState(false);
  const isId = lang === "id";

  return (
    <section
      id="faq"
      className="scroll-mt-28 border-t border-[#1F3F47]/14 bg-[#F6F7F8] text-[#12161B]"
      aria-labelledby="faq-section-title"
    >
      <Container className="py-20 lg:py-28">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink">
              <TextScramble text={dict.pages.home.faq.eyebrow} trigger="inview" />
            </p>
            <h2
              id="faq-section-title"
              className="mt-2 py-0.5 font-onest text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[#12161B]"
            >
              <KineticText as="span" splitBy="words" triggerStart="top bottom" className="block">
                {dict.pages.home.faq.title}
              </KineticText>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3A3F45]">
              {dict.pages.home.faq.subtitle}
            </p>

            <div className="mt-7 rounded-[2px] border border-[#1F3F47]/18 bg-white px-5 py-4">
              <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2F5F68]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#2F5F68]" aria-hidden="true" />
                {isId ? "DISKUSI LANGSUNG" : "DIRECT CONSULTATION"}
              </p>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[#3A3F45]">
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
                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#12161B]/40 pb-0.5 text-sm font-bold text-[#12161B] transition-colors hover:border-[#2F5F68] hover:text-[#2F5F68]"
              >
                {isId ? "Tanya langsung via WhatsApp" : "Ask directly on WhatsApp"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#1F3F47]/14 border-y border-[#1F3F47]/18 bg-white">
              {orderedItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    hidden={!showAll && idx >= featuredItems.length}
                    className={cn(
                      "relative transition-colors duration-200",
                      isOpen ? "bg-white" : "bg-[#F9FAFB] hover:bg-white",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#2F5F68] transition-transform duration-300",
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
                            isOpen ? "text-[#12161B]" : "text-[#2F5F68]",
                          )}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] font-semibold leading-snug text-[#12161B] sm:text-base">
                          {item.question[lang]}
                        </span>
                      </span>

                      <span
                        className={cn(
                          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border transition-colors",
                          isOpen
                            ? "border-[#1F3F47] bg-[#1F3F47] text-[#F6F7F8]"
                            : "border-[#1F3F47]/20 bg-transparent text-[#3A3F45]",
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
                        <p className="max-w-[66ch] pb-5 pl-12 pr-6 text-sm leading-relaxed text-[#3A3F45] sm:pl-14">
                          {item.answer[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => {
                playUiClick();
                setShowAll(!showAll);
              }}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#1F3F47]/25 bg-white px-4 text-sm font-bold text-[#12161B] transition-colors hover:border-[#2F5F68] hover:text-[#2F5F68]"
            >
              {showAll
                ? isId ? "Tampilkan lebih sedikit" : "Show fewer"
                : isId ? `Lihat semua ${orderedItems.length} pertanyaan` : `See all ${orderedItems.length} questions`}
              <Plus className={cn("h-4 w-4 transition-transform", showAll && "rotate-45")} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

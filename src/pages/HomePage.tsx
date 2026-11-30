import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { ChaosToSystemChapter } from "@/components/home/ChaosToSystemChapter";
import { HomeHero } from "@/components/home/HomeHero";
import { StudioChapters } from "@/components/home/StudioChapters";
import { StudioInstrument } from "@/components/home/StudioInstrument";
import { faqItems } from "@/data/faq";
import { useLang } from "@/i18n/use-lang";
import { usePageMeta } from "@/i18n/use-page-meta";
import { clearPageJsonLd, faqPageJsonLd, setPageJsonLd } from "@/lib/json-ld";
import { ScrollTrigger, ensureMotionPlugins } from "@/lib/motion";

export function HomePage() {
  usePageMeta("home", "home");
  const { lang } = useLang();
  const [activeAccent, setActiveAccent] = useState("#7FB3BC");

  useEffect(() => {
    setPageJsonLd(
      faqPageJsonLd(
        faqItems.map((item) => ({
          question: item.question[lang],
          answer: item.answer[lang],
        })),
      ),
    );
    return () => clearPageJsonLd();
  }, [lang]);

  useEffect(() => {
    ensureMotionPlugins();
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      ScrollTrigger.refresh();
    };
  }, [lang]);

  return (
    <PageShell headerTheme="dark" showMobileConsultation={false}>
      <HomeHero activeAccent={activeAccent} />
      <ChaosToSystemChapter />
      <StudioInstrument lang={lang} onAccentChange={setActiveAccent} />
      <StudioChapters />
    </PageShell>
  );
}

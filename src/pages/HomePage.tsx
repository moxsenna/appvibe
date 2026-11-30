import { useEffect } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { HomeHero } from "@/components/home/HomeHero";
import { StudioChapters } from "@/components/home/StudioChapters";
import { usePageMeta } from "@/i18n/use-page-meta";
import { useLang } from "@/i18n/use-lang";
import { faqItems } from "@/data/faq";
import { clearPageJsonLd, faqPageJsonLd, setPageJsonLd } from "@/lib/json-ld";

export function HomePage() {
  usePageMeta("home", "home");
  const { lang } = useLang();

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

  return (
    <PageShell showMobileConsultation={false}>
      <HomeHero />
      <StudioChapters />
    </PageShell>
  );
}

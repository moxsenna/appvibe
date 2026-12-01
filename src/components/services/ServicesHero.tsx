import { ArrowDown, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

export function ServicesHero() {
  const { lang, dict } = useLang();
  const whatsappUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));

  return (
    <PageHero
      eyebrow={dict.pages.services.hero.eyebrow}
      title={dict.pages.services.hero.title}
      description={dict.pages.services.hero.description}
    >
      <div className="flex flex-wrap gap-3">
        <MagneticButton>
          <Button
            href={whatsappUrl}
            surface="dark"
            size="lg"
            data-cursor="cta"
            className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
            onClick={() =>
              trackEvent("cta_whatsapp_click", {
                location: "services_hero_primary",
              })
            }
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {dict.common.cta.consult}
          </Button>
        </MagneticButton>
        <Button
          href="#layanan-detail"
          variant="secondary"
          surface="dark"
          size="lg"
          data-cursor="view"
          className="border border-mint-rim/30 bg-petrol-deep text-[#F6F7F8] hover:border-mint-glow/60 hover:bg-petrol"
        >
          {lang === "id" ? "Lihat Detail Layanan" : "See service details"}
          <ArrowDown className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </PageHero>
  );
}

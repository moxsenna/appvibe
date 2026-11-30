import { MessageCircle, Send } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  buildWhatsAppUrl,
  getContactConsultationMessage,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

export function ContactHero() {
  const { lang, dict } = useLang();
  const whatsappUrl = buildWhatsAppUrl(getContactConsultationMessage(lang));

  return (
    <PageHero
      eyebrow={dict.pages.contact.hero.eyebrow}
      title={dict.pages.contact.hero.title}
      description={dict.pages.contact.hero.description}
    >
      <div className="flex flex-wrap gap-3">
        <MagneticButton>
          <Button
            href={whatsappUrl}
            size="lg"
            data-cursor="cta"
            className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-mint-rim"
            onClick={() =>
              trackEvent("cta_whatsapp_click", {
                location: "contact_hero_primary",
              })
            }
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            {lang === "id"
              ? "Kirim Pesan via WhatsApp"
              : "Message us on WhatsApp"}
          </Button>
        </MagneticButton>
        <Button
          href="#form-kontak"
          variant="secondary"
          size="lg"
          data-cursor="view"
          className="border border-mint-glow/25 bg-petrol-deep text-[#F1F9F7] hover:border-mint-glow/55 hover:bg-petrol"
        >
          <Send className="h-4 w-4" aria-hidden />
          {lang === "id" ? "Isi Form di Bawah" : "Fill the form below"}
        </Button>
      </div>
    </PageHero>
  );
}

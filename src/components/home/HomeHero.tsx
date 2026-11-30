import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { StudioInstrument } from "@/components/home/StudioInstrument";
import { buildWhatsAppUrl, getHomeConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import "@/styles/studio-hero.css";

export function HomeHero() {
  const { lang } = useLang();
  const id = lang === "id";

  return (
    <section className="studio-hero" aria-labelledby="studio-title">
      <div className="studio-hero__inner">
        <div className="studio-hero__intro">
          <h1 id="studio-title">
            <span className="studio-hero__offer">{id ? "Website & software" : "Websites & software"}</span>{" "}
            <span className="studio-hero__promise">{id ? "untuk bisnis yang ingin tumbuh." : "for businesses ready to grow."}</span>
          </h1>
          <div className="studio-hero__brief">
            <p>
              {id
                ? "Bantu calon pelanggan memahami dan memilih layanan Anda. Permudah kerja tim dengan dashboard dan CRM yang mengikuti alur bisnis Anda."
                : "Help customers understand and choose your services. Give your team dashboards and CRM that fit the way you work."}
            </p>
            <div className="studio-hero__actions">
              <a
                className="studio-hero__consult"
                href={buildWhatsAppUrl(getHomeConsultationMessage(lang))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_whatsapp_click", { location: "home_hero_secondary" })}
              >
                <MessageCircle size={16} aria-hidden="true" />
                {id ? "Konsultasi gratis" : "Free consultation"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a className="studio-hero__jump" href="#studio-instrument">
                {id ? "Jelajahi demo" : "Explore demos"} <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <StudioInstrument lang={lang} />
      </div>
    </section>
  );
}

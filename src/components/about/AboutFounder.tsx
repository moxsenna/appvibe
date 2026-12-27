import { ArrowRight, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ParallaxFrame } from "@/components/motion/ParallaxFrame";
import { AmbientHorizonLayer } from "@/components/portfolio/ShaderSpotlightMedia";
import {
  buildWhatsAppUrl,
  getDefaultConsultationMessage,
  getWhatsAppDisplayNumber,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

const LINKEDIN_URL = "https://www.linkedin.com/in/bima-putra-sena/";
const EMAIL = "hello@appvibe.web.id";
const LOCATION = {
  id: "Indonesia · remote-friendly",
  en: "Indonesia · remote-friendly",
};

const copy = {
  id: {
    eyebrow: "Tentang Founder",
    role: "Founder & Developer · AppVibe Studio",
    involved: "Terlibat langsung di setiap proyek",
    involvedSub: "Dari diskusi awal hingga go-live",
    linkedin: "Connect di LinkedIn",
    email: "Email",
    chat: "Chat WhatsApp",
    photoAlt: "Foto Bima Putra Sena, Founder AppVibe Studio",
    paragraphs: [
      "Sebelum fokus sebagai developer, Bima menghabiskan enam tahun di digital marketing dan membantu klien meraih omzet miliaran rupiah. Pengalaman itu membentuk cara ia melihat proyek: pahami dulu apa yang membuat pelanggan tertarik, apa yang membuat mereka ragu, dan langkah apa yang perlu dipermudah.",
      "Di AppVibe Studio, Bima membawa cara berpikir itu ke pekerjaan sehari-hari — membangun website, sistem informasi, portal mitra, dan dukungan engineering untuk berbagai brand, platform digital, serta institusi pendidikan yang pernah kami kerjakan.",
      "Anda bisa berdiskusi langsung dengan Bima, dari menggali kebutuhan hingga proyek siap digunakan. Tak perlu datang dengan spesifikasi lengkap. Ceritakan bagian yang ingin Anda perbaiki; Bima akan membantu menentukan apa yang layak dibangun dulu dan apa yang bisa menyusul.",
    ],
  },
  en: {
    eyebrow: "About the founder",
    role: "Founder & Developer · AppVibe Studio",
    involved: "Hands-on on every project",
    involvedSub: "From first call to go-live",
    linkedin: "Connect on LinkedIn",
    email: "Email",
    chat: "WhatsApp chat",
    photoAlt: "Photo of Bima Putra Sena, Founder of AppVibe Studio",
    paragraphs: [
      "Before focusing on development, Bima spent six years in digital marketing and helped clients generate billions of rupiah in revenue. That experience shapes where he starts: what draws customers in, what makes them hesitate, and how to make their next step easier.",
      "At AppVibe Studio, Bima brings that perspective to every collaboration — building websites, operational systems, partner portals, and engineering foundations across the brands, digital platforms, and learning institutions we have worked with.",
      "You can work directly with Bima from your first conversation to launch. No detailed specification required. Tell him what you’d like to improve, and he’ll help you decide what to build first and what can wait.",
    ],
  },
} as const;

export function AboutFounder() {
  const { lang } = useLang();
  const t = copy[lang];
  const waDisplay = getWhatsAppDisplayNumber();
  const waUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));

  return (
    <section
      data-surface="obsidian"
      className="relative overflow-x-clip border-t border-mint-rim/20 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <AmbientHorizonLayer intensity={0.45} />

      <Container className="relative z-10 py-14 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-mint-rim/25 bg-petrol-deep p-2 shadow-2xl">
                <ParallaxFrame
                  intensity={6}
                  scale={1.08}
                  className="aspect-[4/5] w-full rounded-xl bg-obsidian"
                >
                  <img
                    src="/images/about/founder.webp"
                    alt={t.photoAlt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = "none";
                    }}
                  />
                </ParallaxFrame>
                <div className="flex items-center justify-between px-3 pb-2 pt-3">
                  <div>
                    <p className="font-onest text-sm font-bold text-[#F6F7F8]">
                      {t.involved}
                    </p>
                    <p className="text-xs text-[#CBD5DC]">{t.involvedSub}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded border border-mint-rim/25 bg-obsidian/70 px-2.5 py-1 font-mono text-[10px] text-mint-glow">
                    <MapPin className="h-3 w-3 text-mint-rim" aria-hidden />
                    {LOCATION[lang]}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
                {t.eyebrow}
              </p>
              <KineticText
                as="h2"
                className="mt-2 font-onest text-display-md font-bold tracking-tight text-[#F6F7F8]"
              >
                Bima Putra Sena
              </KineticText>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-mint-rim">
                {t.role}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Web Development", "Product Design", "Business Strategy"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="rounded border border-mint-rim/20 bg-petrol-deep/80 px-2.5 py-1 font-mono text-[11px] text-[#CBD5DC]"
                    >
                      {badge}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-6 space-y-4 rounded-xl border border-mint-rim/15 bg-petrol-deep/65 p-6 text-[15px] leading-relaxed text-[#CBD5DC]">
                {t.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <Button
                    href={waUrl}
                    surface="dark"
                    size="lg"
                    data-cursor="cta"
                    className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                    onClick={() =>
                      trackEvent("cta_whatsapp_click", {
                        location: "about_founder_cta",
                      })
                    }
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {waDisplay ? `${t.chat} · ${waDisplay}` : t.chat}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </MagneticButton>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-mint-rim/30 bg-petrol-deep px-4 py-2 text-sm font-medium text-[#F6F7F8] transition-colors hover:border-mint-glow/60 hover:text-mint-glow"
                >
                  <Linkedin className="h-4 w-4" aria-hidden />
                  {t.linkedin}
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  data-cursor="view"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-mint-rim/30 bg-petrol-deep px-4 py-2 text-sm font-medium text-[#F6F7F8] transition-colors hover:border-mint-glow/60 hover:text-mint-glow"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

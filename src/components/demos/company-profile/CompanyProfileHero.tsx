import { ArrowRight, ArrowUpRight } from "lucide-react";
import { brand } from "@/data/demos/company-profile/brand";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";

const heroCopy = {
  id: {
    h1: "Rapikan operasional, SOP, dan pipeline penjualan sebelum tim Anda kewalahan",
    sub: "Pratama Karya Konsultan mendampingi direksi dan manajer operasional membangun sistem kerja yang terukur — dari audit alur kerja hingga dashboard kendali mingguan.",
    ctaPrimary: "Jadwalkan Konsultasi",
    ctaEstimator: "Hitung Estimasi Scope",
    ctaSecondary: "Chat via WhatsApp",
    footnote:
      "Konsultasi awal 45 menit bersama Managing Partner — tanpa komitmen proyek.",
    photoAlt: "Diskusi strategi operasional tim eksekutif Pratama Karya Konsultan",
    photoCaptionLeft: "JAKARTA · BANDUNG · REMOTE",
    photoCaptionRight: "RESPONS ≤ 1 HARI KERJA",
    ledger: [
      { value: "68+", label: "proyek operasional & SOP selesai" },
      { value: "4 tahap", label: "alur kerja diagnosis hingga serah terima" },
      { value: "Jakarta & Bandung", label: "pendampingan onsite maupun remote" },
    ],
  },
  en: {
    h1: "Structure your operations, SOPs, and sales pipeline before growth overwhelms your team",
    sub: "Pratama Karya Konsultan partners with leadership and operations managers to build measurable workflows — from process audits to weekly executive KPI dashboards.",
    ctaPrimary: "Book Consultation",
    ctaEstimator: "Estimate Scope & Timeline",
    ctaSecondary: "Chat on WhatsApp",
    footnote:
      "45-minute discovery session with a Managing Partner — zero project obligation.",
    photoAlt: "Executive operations strategy workshop at Pratama Karya Konsultan",
    photoCaptionLeft: "JAKARTA · BANDUNG · REMOTE",
    photoCaptionRight: "REPLY ≤ 1 BUSINESS DAY",
    ledger: [
      { value: "68+", label: "completed operations & SOP engagements" },
      { value: "4 stages", label: "structured path from diagnosis to handover" },
      { value: "Jakarta & Bandung", label: "on-site and remote partner advisory" },
    ],
  },
} as const;

type CompanyProfileHeroProps = {
  onNavigate?: (view: string) => void;
};

/**
 * Swiss editorial asymmetric first-viewport hero for Pratama Karya Konsultan.
 */
export function CompanyProfileHero({ onNavigate }: CompanyProfileHeroProps) {
  const { lang } = useLang();
  const copy = heroCopy[lang];
  const whatsappUrl = buildWhatsAppUrl(brand.heroWhatsappIntro[lang]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="border-b border-[#E2E0D8] bg-white text-[#111315]"
    >
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-normal leading-[1.05] tracking-[-0.025em] text-[#111315] [text-wrap:balance]">
                {copy.h1}
              </h1>

              <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#2F343A] sm:text-lg">
                {copy.sub}
              </p>

              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#575D66] sm:text-[15px]">
                {brand.description[lang]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate ? onNavigate("consult") : scrollToSection("inquiry")
                  }
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[2px] border border-[#065F46] bg-[#065F46] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#044E3A] hover:bg-[#044E3A]"
                >
                  {copy.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate ? onNavigate("services") : scrollToSection("estimator")
                  }
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[2px] border border-[#111315] bg-white px-5 py-3 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#F5F4F0]"
                >
                  {copy.ctaEstimator}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_whatsapp_click", {
                      location: "company_profile_hero",
                      brand: brand.name[lang],
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1 border-b border-[#111315]/30 px-1 text-sm font-medium text-[#111315] transition-colors hover:border-[#065F46] hover:text-[#065F46]"
                >
                  {copy.ctaSecondary}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>

              <p className="mt-4 text-xs text-[#575D66]">{copy.footnote}</p>
            </div>

            <div className="mt-10 border-y border-[#111315] bg-[#FAF9F6] lg:mt-12">
              <dl className="grid divide-y divide-[#E2E0D8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {copy.ledger.map((row) => (
                  <div key={row.value} className="px-4 py-4 first:sm:pl-4">
                    <dt className="font-mono text-base font-medium tabular-nums text-[#111315] sm:text-lg">
                      {row.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-[#575D66]">
                      {row.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col border border-[#E2E0D8] bg-[#F5F4F0] lg:col-span-5">
            <div className="relative flex-1 overflow-hidden bg-[#111315] min-h-[300px] sm:min-h-[380px] lg:min-h-[480px]">
              <img
                src="/images/demo/company-project-agency.webp"
                alt={copy.photoAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E0D8] bg-[#F5F4F0] px-4 py-3 font-mono text-[11px] tabular-nums text-[#575D66]">
              <span>{copy.photoCaptionLeft}</span>
              <span className="text-[#065F46]">{copy.photoCaptionRight}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

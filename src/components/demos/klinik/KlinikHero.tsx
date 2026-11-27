import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { klinik, klinikCopy } from "@/data/demos/klinik";
import { CLINIC_EXPERTS } from "@/data/demos/clinic";
import type { ClinicCategoryKey } from "@/data/demos/klinik/extended";
import {
  SERIF_STYLE,
  type KlinikView,
} from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

type KlinikHeroProps = {
  onNavigate?: (view: KlinikView) => void;
  onSelectPillar?: (category: ClinicCategoryKey) => void;
};

type PillarItem = {
  category: ClinicCategoryKey;
  label: { id: string; en: string };
  price: { id: string; en: string };
};

const QUICK_PILLARS: PillarItem[] = [
  {
    category: "skin",
    label: { id: "Kulit", en: "Skin" },
    price: { id: "mulai Rp150rb", en: "from IDR 150k" },
  },
  {
    category: "dental",
    label: { id: "Gigi", en: "Dental" },
    price: { id: "mulai Rp200rb", en: "from IDR 200k" },
  },
  {
    category: "wellness",
    label: { id: "Wellness", en: "Wellness" },
    price: { id: "mulai Rp250rb", en: "from IDR 250k" },
  },
];

export function KlinikHero({ onNavigate, onSelectPillar }: KlinikHeroProps) {
  const { lang } = useLang();
  const copy = klinikCopy.hero;
  const whatsappUrl = buildWhatsAppUrl(
    pick(copy.waHeroIntro, lang).replace("{name}", pick(klinik.name, lang)),
  );

  const handlePillarClick = (category: ClinicCategoryKey) => {
    if (onSelectPillar) {
      onSelectPillar(category);
    } else if (onNavigate) {
      onNavigate("treatments");
    }
  };

  return (
    <section id="top" className="bg-[#FBF8F3] text-[#1F2421]">
      <div className="mx-auto max-w-[82rem] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1
              style={SERIF_STYLE}
              className="text-balance text-[clamp(2.5rem,4.4vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[#1F2421]"
            >
              {pick(copy.headline, lang)}
            </h1>

            <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#465049] sm:text-[17px]">
              {pick(copy.subIntro, lang)}
            </p>

            <p className="mt-3 max-w-[54ch] text-xs leading-relaxed text-[#5B645E] sm:text-[13px]">
              {lang === "id"
                ? "Klinik estetika kulit, dental ringan, kebidanan & konseling non-emergency di Bandung dan Jakarta Selatan."
                : "Non-emergency skin aesthetics, light dental, maternal care & counseling in Bandung and South Jakarta."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate?.("booking")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#9B2C3B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#822330] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
              >
                {lang === "id" ? "Booking Janji" : "Book Appointment"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>

              <button
                type="button"
                onClick={() => onNavigate?.("treatments")}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D5CCC0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
              >
                {lang === "id" ? "Treatment & Tarif" : "Treatments & Fees"}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("cta_whatsapp_click", {
                    location: "klinik_hero_primary",
                  })
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-[#465049] underline decoration-[#D5CCC0] underline-offset-4 transition-colors hover:text-[#9B2C3B] hover:decoration-[#9B2C3B]"
              >
                <MessageCircle className="h-4 w-4 text-[#9B2C3B]" aria-hidden />
                {pick(klinik.mainCta, lang)}
              </a>
            </div>

            {/* Interactive 3-Pillar Quick Filter Strip */}
            <div className="mt-8 border-t border-[#E4DDD2] pt-6">
              <p className="mb-3 text-xs font-medium text-[#5B645E]">
                {lang === "id"
                  ? "Pilih fokus perawatan untuk melihat tarif:"
                  : "Jump directly to treatment pricing by focus:"}
              </p>
              <div
                className="grid gap-2.5 sm:grid-cols-3"
                role="group"
                aria-label={
                  lang === "id"
                    ? "Filter cepat kategori perawatan"
                    : "Quick treatment category filter"
                }
              >
                {QUICK_PILLARS.map((pillar) => (
                  <button
                    key={pillar.category}
                    type="button"
                    onClick={() => handlePillarClick(pillar.category)}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-[#E4DDD2] bg-white px-3.5 py-3 text-left transition-all hover:border-[#9B2C3B] hover:bg-[#E6EFE9]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-[#1F2421] group-hover:text-[#9B2C3B]">
                        {pick(pillar.label, lang)}
                      </span>
                      <span className="mt-0.5 block text-xs tabular-nums text-[#5B645E]">
                        {pick(pillar.price, lang)}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#5B645E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9B2C3B]"
                      aria-hidden
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Real Doctor Avatar Previews */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-[#E6EFE9]/65 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {CLINIC_EXPERTS.slice(0, 4).map((expert) => (
                    <img
                      key={expert.id}
                      src={expert.image}
                      alt={pick(expert.name, lang)}
                      className="h-10 w-10 rounded-full border-2 border-[#FBF8F3] object-cover"
                    />
                  ))}
                </div>
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-[#1F2421]">
                    {lang === "id"
                      ? "4 Dokter, Bidan & Psikolog Praktik"
                      : "4 Practicing Physicians, Midwife & Counselor"}
                  </p>
                  <p className="text-[#465049]">
                    {lang === "id"
                      ? "Jadwal konsultasi personal Bandung & Jakarta"
                      : "Personal consultations in Bandung & Jakarta"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate?.("doctors")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B2C3B] hover:underline"
              >
                {lang === "id" ? "Kenali Tim" : "Meet Team"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>

          {/* Right: Large Serene Clinical Photography + Secondary Facial Inset */}
          <div className="lg:col-span-6">
            <div className="relative pb-6 pl-0 sm:pb-10 sm:pl-8">
              <div className="overflow-hidden rounded-[22px] border border-[#E4DDD2] bg-white shadow-[0_24px_60px_-22px_rgba(31,36,33,0.16)]">
                <img
                  src="/images/demo/natura-skin-clinic-treatment-room.webp"
                  alt={
                    lang === "id"
                      ? "Ruang perawatan tenang NaturaCare Clinic dengan pencahayaan alami"
                      : "Serene natural-light treatment suite at NaturaCare Clinic"
                  }
                  className="aspect-[4/3] w-full object-cover sm:aspect-[16/13]"
                />
              </div>

              <div className="mt-4 flex items-end gap-4 sm:mt-0">
                <div className="w-44 overflow-hidden rounded-2xl border-4 border-[#FBF8F3] bg-white shadow-[0_18px_40px_-14px_rgba(31,36,33,0.22)] sm:absolute sm:bottom-0 sm:left-0 sm:w-52">
                  <img
                    src="/images/demo/klinik-service-facial.webp"
                    alt={
                      lang === "id"
                        ? "Perawatan facial non-invasif di NaturaCare Clinic"
                        : "Non-invasive facial care at NaturaCare Clinic"
                    }
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="flex-1 rounded-xl border border-[#E4DDD2] bg-white/95 px-4 py-3 sm:ml-48 sm:mt-3">
                  <p className="text-xs font-semibold text-[#1F2421]">
                    {lang === "id"
                      ? "Cihapit, Bandung & Dharmawangsa, Jakarta"
                      : "Cihapit, Bandung & Dharmawangsa, Jakarta"}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B645E]">
                    {lang === "id"
                      ? "Senin–Sabtu 08.30–18.00 · Konfirmasi slot bersama admin"
                      : "Mon–Sat 08:30–18:00 · Guided appointment scheduling"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

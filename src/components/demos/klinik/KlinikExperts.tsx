import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import { CLINIC_EXPERTS } from "@/data/demos/clinic";
import { klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

type KlinikExpertsProps = {
  onBookWithDoctor?: (doctorId: string) => void;
};

export function KlinikExperts({ onBookWithDoctor }: KlinikExpertsProps) {
  const { lang } = useLang();
  const section = klinikCopy.experts;

  return (
    <section className="bg-[#FBF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            style={SERIF_STYLE}
            className="text-balance text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1F2421]"
          >
            {pick(section.title, lang)}
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#465049] sm:text-base">
            {pick(section.subtitle, lang)}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CLINIC_EXPERTS.map((expert) => {
            const ctaText = pick(expert.cta, lang);
            const wa = buildWhatsAppUrl(
              pick(section.waTemplate, lang).replace("{cta}", ctaText),
            );
            return (
              <article
                key={expert.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4DDD2] bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(31,36,33,0.14)] sm:p-7"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={expert.image}
                      alt={pick(expert.name, lang)}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-2xl border border-[#E4DDD2] object-cover sm:h-24 sm:w-24"
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        style={SERIF_STYLE}
                        className="text-2xl font-semibold leading-snug text-[#1F2421]"
                      >
                        {pick(expert.name, lang)}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#9B2C3B]">
                        {pick(expert.role, lang)}
                      </p>
                      <p className="mt-2 inline-flex rounded-full bg-[#E6EFE9] px-2.5 py-0.5 text-xs font-medium text-[#1F2421]">
                        {pick(expert.experience, lang)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-medium text-[#5B645E]">
                    {pick(expert.focus, lang)}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#465049]">
                    {pick(expert.bio, lang)}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#ECE6DC] pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#465049]">
                    <Calendar
                      className="h-3.5 w-3.5 shrink-0 text-[#9B2C3B]"
                      aria-hidden
                    />
                    <span>{pick(section.schedulePrefix, lang)}</span>
                    <span className="font-semibold text-[#1F2421]">
                      {pick(expert.schedule, lang)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {onBookWithDoctor && (
                      <button
                        type="button"
                        onClick={() => onBookWithDoctor(expert.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#9B2C3B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#822330]"
                      >
                        {lang === "id" ? "Pilih Jadwal Dokter" : "Book Slot"}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    )}
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("cta_whatsapp_click", {
                          location: "klinik_expert_card",
                          expert: expert.id,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D5CCC0] bg-white px-4 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#9B2C3B] hover:text-[#9B2C3B]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
                      {ctaText}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

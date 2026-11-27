import { Calendar, MessageCircle } from "lucide-react";
import { CLINIC_SCHEDULE } from "@/data/demos/clinic";
import { klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

const dayKeyIndex: Record<string, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

export function KlinikSchedule() {
  const { lang } = useLang();
  const section = klinikCopy.schedule;
  const today = new Date().getDay();

  return (
    <section className="border-t border-[#E4DDD2] bg-[#E6EFE9]/55 py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            style={SERIF_STYLE}
            className="text-balance text-[clamp(1.9rem,3.1vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1F2421]"
          >
            {pick(section.title, lang)}
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#465049] sm:text-base">
            {pick(section.subtitle, lang)}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_SCHEDULE.map((day) => {
            const isToday = dayKeyIndex[day.dayKey] === today;
            const ctaText = pick(day.cta, lang);
            const wa = buildWhatsAppUrl(
              pick(section.waTemplate, lang).replace("{cta}", ctaText),
            );
            const dayLabel = pick(day.day, lang);

            return (
              <div
                key={day.dayKey}
                className={cn(
                  "flex flex-col rounded-2xl border p-5 transition-colors",
                  isToday
                    ? "border-[#9B2C3B] bg-white shadow-[0_14px_34px_-18px_rgba(155,44,59,0.28)]"
                    : "border-[#D8E1DA] bg-white/95 hover:border-[#9B2C3B]/50",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p
                    style={SERIF_STYLE}
                    className="text-2xl font-semibold text-[#1F2421]"
                  >
                    {dayLabel}
                  </p>
                  {isToday && (
                    <span className="rounded-full bg-[#9B2C3B] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {pick(section.todayBadge, lang)}
                    </span>
                  )}
                </div>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#5B645E]">
                  <Calendar className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
                  {pick(day.hours, lang)}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-[#ECE6DC] pt-3.5 text-xs">
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      {pick(section.servicesLabel, lang)}
                    </p>
                    <p className="mt-0.5 text-[#465049]">
                      {pick(day.services, lang)}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1F2421]">
                      {pick(section.expertsLabel, lang)}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[#465049]">
                      {pick(day.experts, lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("cta_whatsapp_click", {
                        location: "klinik_schedule_day",
                        day: day.dayKey,
                      })
                    }
                    className={cn(
                      "inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                      isToday
                        ? "border-[#9B2C3B] bg-[#9B2C3B] text-white hover:bg-[#822330]"
                        : "border-[#D5CCC0] bg-[#FBF8F3] text-[#1F2421] hover:border-[#9B2C3B] hover:text-[#9B2C3B]",
                    )}
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                    {ctaText}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import {
  Calendar,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { trustSignals, klinikCopy, klinik } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

const iconMap = [UserRound, Calendar, Sparkles, MessageCircle, ShieldCheck];

export function KlinikTrustSnapshot() {
  const { lang } = useLang();
  const section = klinikCopy.trust;

  return (
    <section className="border-y border-[#E4DDD2] bg-[#E6EFE9]/70 py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              style={SERIF_STYLE}
              className="text-balance text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1F2421]"
            >
              {pick(section.title, lang)}
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[#465049]">
              {pick(klinik.disclaimer, lang)}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {trustSignals.map((signal, idx) => {
                const Icon = iconMap[idx] ?? Sparkles;
                return (
                  <div
                    key={pick(signal.title, lang)}
                    className="flex items-start gap-3.5 border-t border-[#D2DDD5] pt-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#9B2C3B] shadow-sm">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#1F2421]">
                        {pick(signal.title, lang)}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#465049] sm:text-[13px]">
                        {pick(signal.description, lang)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { AlertTriangle, ShieldCheck } from "lucide-react";
import { klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function KlinikDisclaimer() {
  const { lang } = useLang();
  const section = klinikCopy.disclaimer;

  return (
    <section className="border-t border-[#E4DDD2] bg-[#FBF8F3] py-12 sm:py-16">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="rounded-2xl border border-[#D8E1DA] bg-[#E6EFE9]/60 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#9B2C3B] shadow-sm">
              <ShieldCheck className="h-5 w-5" aria-hidden />
            </span>
            <div className="flex-1">
              <h2
                style={SERIF_STYLE}
                className="text-2xl font-medium text-[#1F2421] sm:text-[28px]"
              >
                {pick(section.title, lang)}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B2C3B]">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden />
                    {pick(section.emergencyTitle, lang)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#465049]">
                    {pick(section.emergencyBody, lang)}
                  </p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F2421]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#9B2C3B]" aria-hidden />
                    {pick(section.consultTitle, lang)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#465049]">
                    {pick(section.consultBody, lang)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1F2421]">
                    {pick(section.outcomesTitle, lang)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#465049]">
                    {pick(section.outcomesBody, lang)}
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

import { CLINIC_TESTIMONIALS } from "@/data/demos/clinic";
import { klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function KlinikTestimonials() {
  const { lang } = useLang();
  const section = klinikCopy.testimonials;

  return (
    <section className="border-t border-[#E4DDD2] bg-[#E6EFE9]/65 py-16 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              style={SERIF_STYLE}
              className="text-balance text-[clamp(1.9rem,3.1vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1F2421]"
            >
              {pick(section.title, lang)}
            </h2>
          </div>
          <p className="max-w-[44ch] text-xs leading-relaxed text-[#465049]">
            <span className="font-semibold text-[#1F2421]">
              {pick(section.alertBold, lang)}
            </span>{" "}
            {pick(section.alertRest, lang)}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {CLINIC_TESTIMONIALS.map((t) => {
            const scenario = pick(t.scenario, lang);
            return (
              <figure
                key={scenario}
                className="flex flex-col justify-between rounded-2xl border border-[#D8E1DA] bg-white p-6 sm:p-7"
              >
                <div>
                  <figcaption className="text-xs font-semibold text-[#9B2C3B]">
                    {scenario}
                  </figcaption>
                  <blockquote
                    style={SERIF_STYLE}
                    className="mt-3 text-xl font-medium leading-snug text-[#1F2421] sm:text-[22px]"
                  >
                    &ldquo;{pick(t.quote, lang)}&rdquo;
                  </blockquote>
                </div>
                <p className="mt-4 border-t border-[#ECE6DC] pt-3 text-xs text-[#5B645E]">
                  {pick(t.label, lang)}
                </p>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

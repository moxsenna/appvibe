import { bookingSteps, klinikCopy } from "@/data/demos/klinik";
import { SERIF_STYLE } from "@/components/demos/klinik/klinikTheme";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export function KlinikBookingSteps() {
  const { lang } = useLang();
  const section = klinikCopy.booking;

  return (
    <section className="border-t border-[#E4DDD2] bg-[#E6EFE9]/60 py-14 sm:py-20">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            style={SERIF_STYLE}
            className="text-balance text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1F2421]"
          >
            {pick(section.title, lang)}
          </h2>
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bookingSteps.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-[#D8E1DA] bg-white p-6"
            >
              <span
                style={SERIF_STYLE}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E6EFE9] text-lg font-semibold tabular-nums text-[#9B2C3B]"
              >
                {step.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#1F2421]">
                {pick(step.title, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#465049]">
                {pick(step.description, lang)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

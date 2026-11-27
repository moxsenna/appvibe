import { Check } from "lucide-react";
import { process } from "@/data/demos/company-profile/process";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Empat tahap kerja yang terstruktur dari konsultasi awal hingga serah terima",
    subtitle:
      "Setiap keterlibatan mengikuti urutan kerja yang transparan — tim Anda tahu agenda minggu berjalan, output yang disiapkan, dan titik evaluasi bersama.",
  },
  en: {
    title: "Four structured engagement stages from discovery to handover",
    subtitle:
      "Every engagement follows a transparent sequence — leadership and operational leads always know this week's agenda, deliverables, and review checkpoints.",
  },
} as const;

/**
 * Sequential architectural ledger for the 4-stage advisory methodology.
 */
export function CompanyProfileProcessTimeline() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section
      id="proses"
      className="section-padding border-b border-[#E2E0D8] bg-white"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <ol className="mt-10 divide-y divide-[#E2E0D8] border-y border-[#111315]">
          {process.map((step) => (
            <li
              key={step.number}
              className="grid gap-6 py-7 lg:grid-cols-12 lg:items-start"
            >
              <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block">
                <span className="font-mono text-2xl font-medium tabular-nums text-[#065F46]">
                  {step.number}
                </span>
                <p className="mt-1 font-mono text-xs text-[#575D66]">
                  {step.duration[lang]}
                </p>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display text-xl font-normal text-[#111315]">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2F343A]">
                  {step.description[lang]}
                </p>
              </div>

              <ul className="space-y-2 border-t border-[#E2E0D8] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                {step.deliverables[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2F343A]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46]"
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

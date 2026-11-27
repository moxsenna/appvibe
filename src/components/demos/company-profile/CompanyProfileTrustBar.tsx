import { brand } from "@/data/demos/company-profile/brand";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Bisnis yang tertata memenangkan kepercayaan lebih cepat",
    subtitle:
      "Pondasi pendampingan kami — terukur, terstruktur, dan mudah dipantau direksi maupun tim pelaksana di setiap tahap.",
    statDesc: "Standar praktik",
  },
  en: {
    title: "Organized businesses earn trust faster",
    subtitle:
      "The foundation of our advisory practice — measurable, structured, and transparent for leadership and frontline teams at every stage.",
    statDesc: "Practice standard",
  },
} as const;

/**
 * Warm-stone editorial Practice Commitment Ledger.
 */
export function CompanyProfileTrustBar() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="border-y border-[#111315] bg-white lg:col-span-7">
            <dl className="grid divide-y divide-[#E2E0D8] sm:grid-cols-2 sm:divide-x">
              {brand.trustStats.map((stat, idx) => (
                <div
                  key={stat.label[lang]}
                  className={
                    idx >= 2
                      ? "border-t border-[#E2E0D8] p-5 sm:border-t sm:p-6"
                      : "p-5 sm:p-6"
                  }
                >
                  <dt className="font-mono text-2xl font-medium tabular-nums text-[#065F46] sm:text-[1.75rem]">
                    {stat.value[lang]}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[#111315]">
                    {stat.label[lang]}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#575D66]">{t.statDesc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}

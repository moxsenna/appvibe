import { whyUs } from "@/data/demos/company-profile/whyUs";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Prinsip kerja yang membedakan pendekatan pendampingan kami",
  },
  en: {
    title: "Operating principles that define how we advise client teams",
  },
} as const;

/**
 * Architectural 2x2 differentiation grid on warm stone.
 */
export function CompanyProfileWhyUs() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl [text-wrap:balance]">
            {t.title}
          </h2>
        </div>

        <div className="mt-10 grid border-l border-t border-[#D6D3C9] bg-white sm:grid-cols-2">
          {whyUs.map((item, idx) => (
            <div
              key={item.title[lang]}
              className="border-b border-r border-[#D6D3C9] p-6 sm:p-8"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-[#065F46]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-normal text-[#111315]">
                {item.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#2F343A]">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

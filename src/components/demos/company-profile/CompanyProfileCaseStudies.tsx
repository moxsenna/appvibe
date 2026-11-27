import { caseStudies } from "@/data/demos/company-profile/caseStudies";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Bagaimana struktur kerja membantu bisnis jasa bertumbuh terukur",
    subtitle:
      "Tiga studi ilustratif (bukan klien nyata) yang menunjukkan dampak nyata penataan alur inquiry, standar CS, dan pelaporan mingguan.",
    challenge: "Tantangan",
    approach: "Pendekatan",
    outcome: "Hasil",
  },
  en: {
    title: "How structured workflows help service firms scale measurably",
    subtitle:
      "Three illustrative advisory briefs (not real clients) demonstrating the impact of disciplined inquiry routing, CS standards, and weekly reporting.",
    challenge: "Challenge",
    approach: "Approach",
    outcome: "Outcome",
  },
} as const;

/**
 * Editorial advisory briefs displaying challenge, approach, outcome, and ledger metrics.
 */
export function CompanyProfileCaseStudies() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-white">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between border border-[#E2E0D8] border-t-2 border-t-[#111315] bg-white p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-semibold text-[#065F46]">
                  {cs.industry[lang]}
                </p>
                <h3 className="mt-2 font-display text-xl font-normal leading-snug text-[#111315]">
                  {cs.scope[lang]}
                </h3>

                <dl className="mt-6 divide-y divide-[#E2E0D8] border-t border-[#E2E0D8]">
                  <BriefRow label={t.challenge} body={cs.challenge[lang]} />
                  <BriefRow label={t.approach} body={cs.approach[lang]} />
                  <BriefRow label={t.outcome} body={cs.outcome[lang]} highlight />
                </dl>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#111315] pt-4">
                {cs.metrics.map((m, mIdx) => (
                  <div key={`${cs.id}-m-${mIdx}`}>
                    <dt className="font-mono text-sm font-medium tabular-nums text-[#111315] sm:text-base">
                      {m.value[lang]}
                    </dt>
                    <dd className="mt-1 text-[11px] leading-snug text-[#575D66]">
                      {m.label[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function BriefRow({
  label,
  body,
  highlight = false,
}: {
  label: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <div className="py-3.5">
      <dt
        className={
          highlight
            ? "text-xs font-semibold text-[#065F46]"
            : "text-xs font-semibold text-[#111315]"
        }
      >
        {label}
      </dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-[#2F343A]">{body}</dd>
    </div>
  );
}

import { testimonials } from "@/data/demos/company-profile/testimonials";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Perubahan operasional yang dirasakan setelah sistem kerja tertata",
    disclaimerBold: "Catatan ilustratif:",
    disclaimer:
      "Testimoni berikut adalah skenario contoh (bukan klien nyata). Nama, peran, dan industri digunakan untuk menggambarkan pola hasil yang lazim dicapai.",
    outcomeLabel: "Dampak Utama",
  },
  en: {
    title: "Operational shifts clients see once core workflows are structured",
    disclaimerBold: "Illustrative note:",
    disclaimer:
      "These scenario testimonials represent illustrative personas rather than named client endorsements.",
    outcomeLabel: "Key Outcome",
  },
} as const;

/**
 * Editorial scenario testimonials with sharp hairline frames on warm stone.
 */
export function CompanyProfileTestimonials() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 border-l-2 border-[#065F46] bg-white px-4 py-3 text-xs leading-relaxed text-[#2F343A] sm:text-sm">
            <span className="font-semibold text-[#111315]">
              {t.disclaimerBold}
            </span>{" "}
            {t.disclaimer}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-[#D6D3C9] bg-white p-6 sm:p-7"
            >
              <div>
                <blockquote className="font-display text-lg font-normal italic leading-relaxed text-[#111315] sm:text-xl">
                  &ldquo;{item.quote[lang]}&rdquo;
                </blockquote>

                <div className="mt-5 border-t border-[#E2E0D8] pt-4">
                  <p className="text-xs font-semibold text-[#065F46]">
                    {t.outcomeLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111315]">
                    {item.outcome[lang]}
                  </p>
                </div>
              </div>

              <footer className="mt-6 flex items-center gap-3.5 border-t border-[#E2E0D8] pt-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] bg-[#0F172A] font-mono text-xs font-medium text-white"
                  aria-hidden
                >
                  {item.name[lang]
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#111315]">
                    {item.name[lang]}
                  </p>
                  <p className="text-xs text-[#575D66]">
                    {item.role[lang]} · {item.industry[lang]}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

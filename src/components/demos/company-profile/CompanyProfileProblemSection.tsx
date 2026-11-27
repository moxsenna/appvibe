import { brand } from "@/data/demos/company-profile/brand";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title:
      "Bisnis Anda mungkin sudah kuat — tetapi belum terbaca seprofesional kapabilitas aslinya",
    subtitle:
      "Banyak perusahaan jasa memiliki kualitas eksekusi yang solid. Namun tanpa struktur alur kerja dan satu rujukan resmi, calon klien ragu melangkah dan tim terus mengulang pekerjaan yang sama.",
  },
  en: {
    title:
      "Your business may already be capable — yet your structure does not signal that professionalism",
    subtitle:
      "Many B2B service firms deliver strong work, yet without documented workflows and one official reference point, prospects hesitate and teams repeat the same explanations.",
  },
} as const;

/**
 * Editorial diagnostic ledger listing operational friction points without card clutter.
 */
export function CompanyProfileProblemSection() {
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

        <ol className="mt-10 divide-y divide-[#E2E0D8] border-y border-[#111315]">
          {brand.painPoints.map((pain, idx) => (
            <li
              key={pain.title[lang]}
              className="grid gap-3 py-5 transition-colors hover:bg-[#FAF9F6] md:grid-cols-12 md:items-baseline md:gap-6 md:px-2"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-[#065F46] md:col-span-1">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg font-normal text-[#111315] sm:text-xl md:col-span-5">
                {pain.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-[#575D66] md:col-span-6">
                {pain.impact[lang]}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

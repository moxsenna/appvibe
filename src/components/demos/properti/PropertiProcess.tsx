import { process } from "@/data/demos/properti/process";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const sectionCopy: Record<Lang, { title: string; subtitle: string }> = {
  id: {
    title: "5 langkah dari listing sampai survei lokasi",
    subtitle: "Alur terstruktur agar kunjungan Anda fokus pada verifikasi ruang dan legalitas.",
  },
  en: {
    title: "Five steps from listing to site visit",
    subtitle: "A structured path so your site visit stays focused on space and legal verification.",
  },
};

export function PropertiProcess() {
  const { lang } = useLang();
  const copy = sectionCopy[lang];

  return (
    <section className="border-t border-[#E5E0D5] bg-white py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <ol className="mt-10 grid divide-y divide-[#E5E0D5] border border-[#E5E0D5] bg-[#FAF8F4] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {process.map((step) => (
            <li key={step.number} className="p-5 sm:p-6">
              <span className="inline-flex h-7 w-7 items-center justify-center bg-[#1C1917] text-xs font-semibold tabular-nums text-[#F5F2EC]">
                {step.number}
              </span>
              <h3 className="mt-4 text-sm font-semibold leading-snug text-[#1C1917]">
                {step.title[lang]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                {step.description[lang]}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

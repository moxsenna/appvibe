import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { KineticText } from "@/components/motion/KineticText";
import { useLang } from "@/i18n/use-lang";

const valuesByLang = {
  id: [
    {
      title: "Bisnis-first, bukan teknologi-first",
      description:
        "Kami mulai dari masalah bisnis Anda — bukan dari tools atau framework yang sedang populer. Rekomendasi dibuat berdasarkan apa yang benar-benar Anda butuhkan di tahap ini.",
    },
    {
      title: "Bukan template yang dipaksakan",
      description:
        "Setiap project didesain sesuai karakter bisnis, industri, dan target customer. Tidak ada template generik yang terlihat sama di semua klien.",
    },
    {
      title: "Tahap-aware, bukan over-engineering",
      description:
        "Mulai dari landing page sederhana, berkembang ke company profile, lalu ke dashboard. Kami sesuaikan scope dengan tahap bisnis Anda, bukan overengineer dari awal.",
    },
    {
      title: "Transparan, tanpa janji palsu",
      description:
        "Timeline, budget, dan scope dibahas terbuka di awal. Tidak ada klaim yang tidak bisa kami pertanggungjawabkan. Proyek klien produksi maupun contoh simulasi studio selalu kami bedakan dan labeli secara jujur.",
    },
  ],
  en: [
    {
      title: "Business-first, not tech-hype-first",
      description:
        "We begin from your real business bottlenecks rather than trendy frameworks. Recommendations fit what you actually need at this stage.",
    },
    {
      title: "Never a forced generic template",
      description:
        "Each project is shaped around your brand voice, industry realities, and customer journey instead of recycled cookie-cutter layouts.",
    },
    {
      title: "Stage-aware, avoiding over-engineering",
      description:
        "Start lean with a conversion landing page, expand into a company profile, then layer dashboards when operations justify it.",
    },
    {
      title: "Transparent scope, zero empty hype",
      description:
        "Timeline, fees, and deliverables are aligned openly upfront. Client production builds and studio simulations are always labeled honestly.",
    },
  ],
} as const;

export function AboutValues() {
  const { lang } = useLang();
  const values = valuesByLang[lang];

  return (
    <section className="border-t border-av-border bg-editorial-paper">
      <Container className="py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="av-eyebrow text-teal-ink">
            {lang === "id" ? "Nilai Utama" : "Core Values"}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {lang === "id"
              ? "4 prinsip yang kami pegang di setiap project"
              : "Four principles behind every build"}
          </KineticText>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={Math.min(i % 2, 1) * 90}>
              <li className="h-full rounded-xl border border-av-border bg-av-surface p-6 shadow-card transition-colors hover:border-petrol/45">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-obsidian font-mono text-xs font-semibold text-mint-glow">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-onest text-lg font-bold text-av-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-av-secondary">
                  {v.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

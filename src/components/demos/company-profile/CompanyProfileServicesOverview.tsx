import { ArrowRight } from "lucide-react";
import { services } from "@/data/demos/company-profile/services";
import { Container } from "@/components/ui/Container";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Enam bidang praktik untuk perusahaan jasa yang siap bertumbuh rapi",
    subtitle:
      "Pilih satu modul prioritas atau kombinasikan bertahap — seluruh praktik dirancang saling terhubung dari diagnosis hingga laporan mingguan.",
    learnMore: "Lihat rincian modul",
  },
  en: {
    title: "Six advisory practices for service firms ready to scale cleanly",
    subtitle:
      "Engage a single priority module or phase them sequentially — every practice connects from operational diagnosis through weekly reporting.",
    learnMore: "View module specification",
  },
} as const;

type CompanyProfileServicesOverviewProps = {
  onSelectService?: (slug: string) => void;
};

/**
 * Hairline-ruled architectural practice matrix on warm stone.
 */
export function CompanyProfileServicesOverview({
  onSelectService,
}: CompanyProfileServicesOverviewProps) {
  const { lang } = useLang();
  const t = copy[lang];

  const handleSelect = (slug: string) => {
    onSelectService?.(slug);
    const el = document.getElementById("layanan-detail");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="layanan"
      className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]"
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

        <div className="mt-10 grid border-l border-t border-[#D6D3C9] bg-white md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.slug}
                className="group flex flex-col justify-between border-b border-r border-[#D6D3C9] p-6 transition-colors hover:bg-[#FAF9F6] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#E2E0D8] pb-4">
                    <Icon className="h-5 w-5 text-[#065F46]" aria-hidden />
                    <span className="text-right text-xs text-[#575D66]">
                      {service.tagline[lang]}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-normal leading-snug text-[#111315]">
                    {service.name[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#2F343A]">
                    {service.shortDescription[lang]}
                  </p>
                </div>

                <a
                  href={`#layanan-${service.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(service.slug);
                    if (window.location.hash !== `#layanan-${service.slug}`) {
                      window.history.replaceState(
                        null,
                        "",
                        `#layanan-${service.slug}`,
                      );
                    }
                  }}
                  className="mt-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#065F46] transition-colors hover:text-[#111315]"
                >
                  {t.learnMore}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

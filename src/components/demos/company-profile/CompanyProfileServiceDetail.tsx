import { useEffect, useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { services } from "@/data/demos/company-profile/services";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Rincian ruang lingkup dan deliverable tiap modul praktik",
    subtitle:
      "Pilih salah satu modul di sebelah kiri untuk meninjau deskripsi lengkap, kecocokan organisasi, deliverable nyata, dan masalah yang diselesaikan.",
    bestFor: "Paling relevan untuk",
    deliverables: "Deliverable konkret",
    painLabel: "Gejala operasional yang ditangani",
  },
  en: {
    title: "Detailed scope and deliverables for every practice module",
    subtitle:
      "Select a module on the left to review full scope, organizational fit, tangible deliverables, and the operational friction it resolves.",
    bestFor: "Best suited for",
    deliverables: "Tangible deliverables",
    painLabel: "Operational friction addressed",
  },
} as const;

type CompanyProfileServiceDetailProps = {
  activeSlug?: string;
  onSelectService?: (slug: string) => void;
};

/**
 * Interactive tabbed dossier for inspecting each consulting service in detail.
 */
export function CompanyProfileServiceDetail({
  activeSlug: controlledSlug,
  onSelectService,
}: CompanyProfileServiceDetailProps) {
  const { lang } = useLang();
  const t = copy[lang];
  const [internalSlug, setInternalSlug] = useState(services[0].slug);
  const activeSlug = controlledSlug ?? internalSlug;
  const setActiveSlug = (slug: string) => {
    setInternalSlug(slug);
    onSelectService?.(slug);
  };

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#layanan-")) return;
      const slug = hash.replace("#layanan-", "");
      if (services.some((s) => s.slug === slug)) {
        setInternalSlug(slug);
        onSelectService?.(slug);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [onSelectService]);

  const active = services.find((s) => s.slug === activeSlug) ?? services[0];
  const Icon = active.icon;

  return (
    <section
      id="layanan-detail"
      className="section-padding border-b border-[#E2E0D8] bg-white"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label={t.title}
              className="divide-y divide-[#E2E0D8] border-y border-[#111315]"
            >
              {services.map((service) => {
                const ServiceIcon = service.icon;
                const isActive = service.slug === activeSlug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlug(service.slug)}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-3.5 text-left text-sm transition-colors",
                      isActive
                        ? "bg-[#F5F4F0] font-semibold text-[#111315]"
                        : "bg-white font-medium text-[#2F343A] hover:bg-[#FAF9F6] hover:text-[#111315]",
                    )}
                  >
                    <ServiceIcon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-[#065F46]" : "text-[#575D66]",
                      )}
                      aria-hidden
                    />
                    <span className="flex-1">{service.name[lang]}</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform",
                        isActive
                          ? "translate-x-0.5 text-[#065F46]"
                          : "text-[#9AA0A6]",
                      )}
                      aria-hidden
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`layanan-${active.slug}`}
            role="tabpanel"
            className="border border-[#E2E0D8] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-8"
          >
            <div className="flex items-start gap-4 border-b border-[#E2E0D8] pb-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#065F46] bg-[#065F46] text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-2xl font-normal text-[#111315]">
                  {active.name[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#065F46]">
                  {active.tagline[lang]}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
              {active.fullDescription[lang]}
            </p>

            <div className="mt-7 grid gap-6 border-t border-[#E2E0D8] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#111315]">
                  {t.bestFor}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.bestFor[lang].map((item) => (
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
              </div>
              <div>
                <p className="text-xs font-semibold text-[#111315]">
                  {t.deliverables}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.deliverables[lang].map((item) => (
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
              </div>
            </div>

            <div className="mt-7 border-t border-[#D6D3C9] bg-white p-4">
              <p className="text-xs font-semibold text-[#065F46]">
                {t.painLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2F343A]">
                {active.painPoint[lang]}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

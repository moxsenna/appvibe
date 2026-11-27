import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { brand } from "@/data/demos/company-profile/brand";
import { services } from "@/data/demos/company-profile/services";
import {
  companyScales,
  modulePricingMap,
  type CompanyScaleId,
} from "@/data/demos/company-profile/teamAndInsights";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export type EstimatorResultPayload = {
  need: string;
  budget: string;
  message: string;
};

type CompanyProfileEstimatorProps = {
  onApplyToConsult: (payload: EstimatorResultPayload) => void;
};

const copy = {
  id: {
    title: "Simulasikan kebutuhan modul, durasi pendampingan & kisaran investasi",
    subtitle:
      "Pilih skala organisasi, modul prioritas, dan ritme implementasi untuk melihat proyeksi durasi kerja serta daftar deliverable awal.",
    scaleLabel: "1. Skala Tim & Organisasi",
    modulesLabel: "2. Pilih Modul Pendampingan (minimal 1)",
    paceLabel: "3. Ritme Implementasi",
    paceStandard: "Standar (4–8 minggu · ritme bertahap)",
    paceSprint: "Sprint Intensif (25% lebih cepat · workshop 2×/mgu)",
    durationLabel: "Estimasi Durasi",
    weeksUnit: "minggu",
    budgetLabel: "Kisaran Investasi",
    workshopsLabel: "Sesi Workshop Tim",
    sessionsUnit: "sesi terarah",
    deliverablesTitle: "Deliverable yang Tercakup",
    applyBtn: "Ajukan Scope Ini ke Konsultasi",
    disclaimer:
      "Angka di atas merupakan proyeksi awal untuk kompleksitas standar. Proposal final disusun setelah sesi discovery 45 menit.",
  },
  en: {
    title: "Estimate consulting modules, duration & investment range",
    subtitle:
      "Select your organization scale, priority modules, and delivery pace to project an indicative timeline and core deliverables.",
    scaleLabel: "1. Team & Organization Scale",
    modulesLabel: "2. Select Consulting Modules (at least 1)",
    paceLabel: "3. Implementation Pace",
    paceStandard: "Standard (steady weekly rollout)",
    paceSprint: "Intensive Sprint (25% faster · 2 workshops/wk)",
    durationLabel: "Estimated Timeline",
    weeksUnit: "weeks",
    budgetLabel: "Investment Range",
    workshopsLabel: "Team Workshops",
    sessionsUnit: "guided sessions",
    deliverablesTitle: "Included Deliverables",
    applyBtn: "Send This Scope to Consultation",
    disclaimer:
      "Figures are indicative estimates for standard complexity. A tailored proposal is prepared after the 45-minute discovery session.",
  },
} as const;

/**
 * Interactive Scope & Timeline Estimator styled as a Swiss advisory ledger.
 */
export function CompanyProfileEstimator({
  onApplyToConsult,
}: CompanyProfileEstimatorProps) {
  const { lang } = useLang();
  const t = copy[lang];
  const [scaleId, setScaleId] = useState<CompanyScaleId>("growth");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "audit-operasional",
    "penyusunan-sop",
  ]);
  const [pace, setPace] = useState<"standard" | "sprint">("standard");

  const toggleModule = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 1 ? prev.filter((s) => s !== slug) : prev;
      }
      return [...prev, slug];
    });
  };

  const estimate = useMemo(() => {
    const scale = companyScales.find((s) => s.id === scaleId) ?? companyScales[0];
    let rawWeeks = scale.baseWeeks;
    let minJuta = 0;
    let maxJuta = 0;
    let workshops = 0;

    selectedSlugs.forEach((slug, idx) => {
      const m = modulePricingMap[slug];
      if (!m) return;
      rawWeeks += idx === 0 ? m.weeks : Math.max(1, m.weeks - 1);
      minJuta += m.baseMinJuta * scale.multiplier;
      maxJuta += m.baseMaxJuta * scale.multiplier;
      workshops += m.workshops;
    });

    if (selectedSlugs.length >= 3) {
      minJuta *= 0.9;
      maxJuta *= 0.9;
    }

    if (pace === "sprint") {
      rawWeeks = Math.max(2, Math.round(rawWeeks * 0.75));
      minJuta *= 1.12;
      maxJuta *= 1.12;
    }

    const minRounded = Math.round(minJuta);
    const maxRounded = Math.round(maxJuta);
    const selectedServices = services.filter((s) =>
      selectedSlugs.includes(s.slug),
    );
    const deliverables = selectedServices
      .flatMap((s) => s.deliverables[lang])
      .slice(0, 6);

    const budgetBucket =
      maxRounded <= 25
        ? lang === "id"
          ? "10–25 juta"
          : "IDR 10–25M"
        : maxRounded <= 50
          ? lang === "id"
            ? "25–50 juta"
            : "IDR 25–50M"
          : lang === "id"
            ? "> 50 juta"
            : "Over IDR 50M";

    const serviceNeedIndexMap: Record<string, number> = {
      "audit-operasional": 0,
      "penyusunan-sop": 1,
      "optimasi-sales": 2,
      "digitalisasi-workflow": 3,
      "pendampingan-manajemen": 4,
      "dashboard-reporting": 5,
    };
    const firstSlug = selectedServices[0]?.slug ?? "audit-operasional";
    const needIndex = serviceNeedIndexMap[firstSlug] ?? 0;
    const primaryNeed = brand.inquiryNeedOptions[lang][needIndex];

    return {
      weeksMin: Math.max(2, rawWeeks - 1),
      weeksMax: rawWeeks + 1,
      minRounded,
      maxRounded,
      workshops,
      deliverables,
      selectedServices,
      budgetBucket,
      primaryNeed,
    };
  }, [scaleId, selectedSlugs, pace, lang]);

  const handleApply = () => {
    const scaleLabel =
      companyScales.find((s) => s.id === scaleId)?.label[lang] ?? scaleId;
    const modNames = estimate.selectedServices.map((s) => s.name[lang]).join(", ");
    const msg =
      lang === "id"
        ? `Estimasi Scope:\n- Skala: ${scaleLabel}\n- Modul: ${modNames}\n- Ritme: ${pace === "sprint" ? "Sprint Intensif" : "Standar"}\n- Proyeksi Durasi: ${estimate.weeksMin}–${estimate.weeksMax} minggu (Rp ${estimate.minRounded}–${estimate.maxRounded} jt)`
        : `Scope Estimate:\n- Scale: ${scaleLabel}\n- Modules: ${modNames}\n- Pace: ${pace === "sprint" ? "Intensive Sprint" : "Standard"}\n- Est. Timeline: ${estimate.weeksMin}–${estimate.weeksMax} weeks (IDR ${estimate.minRounded}–${estimate.maxRounded}M)`;

    onApplyToConsult({
      need: estimate.primaryNeed,
      budget: estimate.budgetBucket,
      message: msg,
    });
  };

  return (
    <section
      id="estimator"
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

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-7 border border-[#D6D3C9] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-[#111315]">
                {t.scaleLabel}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {companyScales.map((scale) => {
                  const active = scaleId === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setScaleId(scale.id)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-[2px] border p-3.5 text-left transition-colors",
                        active
                          ? "border-[#065F46] bg-[#F0F7F4]"
                          : "border-[#D6D3C9] bg-white hover:border-[#111315]",
                      )}
                    >
                      <p className="text-sm font-semibold text-[#111315]">
                        {scale.label[lang]}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#575D66]">
                        {scale.staffNote[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E2E0D8] pt-6">
              <p className="text-sm font-semibold text-[#111315]">
                {t.modulesLabel}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {services.map((service) => {
                  const active = selectedSlugs.includes(service.slug);
                  const Icon = service.icon;
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => toggleModule(service.slug)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-start gap-3 rounded-[2px] border p-3.5 text-left transition-colors",
                        active
                          ? "border-[#065F46] bg-[#F0F7F4]"
                          : "border-[#D6D3C9] bg-white hover:border-[#111315]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border",
                          active
                            ? "border-[#065F46] bg-[#065F46] text-white"
                            : "border-[#E2E0D8] bg-[#FAF9F6] text-[#575D66]",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-[#111315]">
                          {service.name[lang]}
                        </span>
                        <span className="mt-0.5 block font-mono text-xs tabular-nums text-[#575D66]">
                          {modulePricingMap[service.slug]?.weeks ?? 2}{" "}
                          {t.weeksUnit}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E2E0D8] pt-6">
              <p className="text-sm font-semibold text-[#111315]">
                {t.paceLabel}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPace("standard")}
                  aria-pressed={pace === "standard"}
                  className={cn(
                    "rounded-[2px] border px-4 py-3 text-left text-sm font-medium transition-colors",
                    pace === "standard"
                      ? "border-[#065F46] bg-[#F0F7F4] text-[#111315]"
                      : "border-[#D6D3C9] bg-white text-[#2F343A] hover:border-[#111315]",
                  )}
                >
                  {t.paceStandard}
                </button>
                <button
                  type="button"
                  onClick={() => setPace("sprint")}
                  aria-pressed={pace === "sprint"}
                  className={cn(
                    "rounded-[2px] border px-4 py-3 text-left text-sm font-medium transition-colors",
                    pace === "sprint"
                      ? "border-[#065F46] bg-[#F0F7F4] text-[#111315]"
                      : "border-[#D6D3C9] bg-white text-[#2F343A] hover:border-[#111315]",
                  )}
                >
                  {t.paceSprint}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-slate-800 bg-[#0F172A] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="grid grid-cols-2 gap-4 border-b border-slate-700/80 pb-5">
                <div>
                  <p className="text-xs font-medium text-slate-300">
                    {t.durationLabel}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-normal tabular-nums text-white sm:text-3xl">
                    {estimate.weeksMin}–{estimate.weeksMax}{" "}
                    <span className="font-sans text-sm text-slate-300">
                      {t.weeksUnit}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-300">
                    {t.workshopsLabel}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-normal tabular-nums text-white sm:text-3xl">
                    {estimate.workshops}{" "}
                    <span className="font-sans text-sm text-slate-300">
                      {t.sessionsUnit}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 border border-slate-700 bg-slate-900/70 p-4">
                <p className="text-xs font-medium text-slate-300">
                  {t.budgetLabel}
                </p>
                <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-white">
                  {lang === "id"
                    ? `Rp ${estimate.minRounded} – ${estimate.maxRounded} Juta`
                    : `IDR ${estimate.minRounded}M – ${estimate.maxRounded}M`}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-200">
                  {t.deliverablesTitle}
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                  {estimate.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-700/80 pt-5">
              <button
                type="button"
                onClick={handleApply}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#065F46] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#047857]"
              >
                {t.applyBtn}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {t.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

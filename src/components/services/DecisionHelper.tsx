import { useState } from "react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticText } from "@/components/motion/KineticText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { AmbientHorizonLayer } from "@/components/portfolio/ShaderSpotlightMedia";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";

type NeedId = "landing-page" | "company-profile" | "dashboard" | "automation";
type BudgetId = "lt10" | "10-25" | "25-50" | "gt50" | "unsure";

const needs: { id: NeedId; label: { id: string; en: string } }[] = [
  {
    id: "landing-page",
    label: { id: "Promosi / event / iklan", en: "Promo / event / ads" },
  },
  {
    id: "company-profile",
    label: { id: "Profil bisnis resmi", en: "Official business profile" },
  },
  {
    id: "dashboard",
    label: { id: "Kelola data / leads internal", en: "Manage internal data / leads" },
  },
  {
    id: "automation",
    label: { id: "Sambungkan tools & pembayaran", en: "Connect tools & payments" },
  },
];

const budgets: { id: BudgetId; label: { id: string; en: string } }[] = [
  { id: "lt10", label: { id: "< Rp10jt", en: "< IDR 10m" } },
  { id: "10-25", label: { id: "Rp10–25jt", en: "IDR 10–25m" } },
  { id: "25-50", label: { id: "Rp25–50jt", en: "IDR 25–50m" } },
  { id: "gt50", label: { id: "> Rp50jt", en: "> IDR 50m" } },
  { id: "unsure", label: { id: "Belum tahu", en: "Not sure yet" } },
];

const recommendation: Record<NeedId, { id: string; en: string }> = {
  "landing-page": {
    id: "Landing Page — mulai Rp499rb, jadi < 7 hari",
    en: "Landing Page — from IDR 499k, ready in < 7 days",
  },
  "company-profile": {
    id: "Company Profile — mulai Rp2.500.000, 7–30 hari",
    en: "Company Profile — from IDR 2.5m, 7–30 days",
  },
  dashboard: {
    id: "Web App / Dashboard — by scope, 30–90 hari",
    en: "Web App / Dashboard — by scope, 30–90 days",
  },
  automation: {
    id: "Integrasi & Automation — by scope",
    en: "Integration & Automation — by scope",
  },
};

export function DecisionHelper() {
  const { lang } = useLang();
  const [need, setNeed] = useState<NeedId | null>(null);
  const [budget, setBudget] = useState<BudgetId | null>(null);

  const needLabel = needs.find((n) => n.id === need)?.label[lang] ?? "";
  const budgetLabel = budgets.find((b) => b.id === budget)?.label[lang] ?? "";
  const ready = need !== null && budget !== null;
  const message =
    lang === "id"
      ? `Halo AppVibe, saya butuh: ${needLabel}. Budget saya: ${budgetLabel}. Minta rekomendasi scope yang paling pas.`
      : `Hi AppVibe, I need: ${needLabel}. My budget: ${budgetLabel}. Please recommend the best-fit scope.`;
  const waUrl = buildWhatsAppUrl(message);

  const optionCls = (active: boolean) =>
    cn(
      "min-h-[48px] rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-all duration-200",
      active
        ? "border-mint-glow bg-mint-glow text-obsidian shadow-[0_0_24px_-8px_rgba(147,196,205,0.45)]"
        : "border-mint-rim/25 bg-petrol-deep/85 text-[#CBD5DC] hover:border-mint-glow/60 hover:bg-petrol hover:text-[#F6F7F8]",
    );

  return (
    <section
      id="panduan"
      data-surface="obsidian"
      aria-label={lang === "id" ? "Panduan pilih layanan" : "Service guide"}
      className="relative scroll-mt-20 overflow-x-clip border-t border-mint-rim/20 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <AmbientHorizonLayer intensity={0.48} />

      <Container className="relative z-10 py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-glow">
            {lang === "id" ? "Panduan 30 detik" : "30-second guide"}
          </p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-[#F6F7F8]"
          >
            {lang === "id"
              ? "Bingung mulai dari mana?"
              : "Not sure where to start?"}
          </KineticText>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#CBD5DC]">
            {lang === "id"
              ? "Jawab 2 pertanyaan — kami tunjukkan layanan yang paling pas beserta tombol WhatsApp yang sudah terisi."
              : "Answer 2 questions — we point you to the best-fit service with a prefilled WhatsApp button."}
          </p>
        </div>

        <div className="mt-8 grid max-w-4xl gap-8 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
              {lang === "id" ? "01 · Kebutuhan utama" : "01 · Main need"}
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {needs.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={need === n.id}
                  onClick={() => setNeed(n.id)}
                  className={optionCls(need === n.id)}
                >
                  {n.label[lang]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-mint-rim">
              {lang === "id" ? "02 · Kisaran budget" : "02 · Budget range"}
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {budgets.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={budget === b.id}
                  onClick={() => setBudget(b.id)}
                  className={optionCls(budget === b.id)}
                >
                  {b.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          className={cn(
            "mt-8 max-w-4xl rounded-xl border p-6 transition-colors duration-300",
            ready
              ? "border-mint-glow/45 bg-petrol-deep/90 shadow-[0_20px_50px_-25px_rgba(127,179,188,0.28)]"
              : "border-mint-rim/20 bg-petrol-deep/60",
          )}
        >
          <div key={`${need ?? "none"}-${budget ?? "none"}`} className="anim-fade">
            {ready && need ? (
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mint-glow">
                    <Sparkles className="h-3.5 w-3.5 text-mint-rim" aria-hidden />
                    {lang === "id"
                      ? "Rekomendasi untuk Anda"
                      : "Recommended for you"}
                  </p>
                  <p className="mt-2 font-onest text-lg font-bold text-[#F6F7F8]">
                    {recommendation[need][lang]}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#CBD5DC]">
                    {needLabel} · {budgetLabel}
                  </p>
                </div>
                <MagneticButton>
                  <Button
                    href={waUrl}
                    surface="dark"
                    size="lg"
                    data-cursor="cta"
                    className="shrink-0 border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                    onClick={() =>
                      trackEvent("cta_whatsapp_click", {
                        location: "decision_helper",
                        need,
                        budget,
                      })
                    }
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    {lang === "id"
                      ? "Diskusikan rekomendasi ini"
                      : "Discuss this pick"}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </MagneticButton>
              </div>
            ) : (
              <p className="text-sm text-[#CBD5DC]">
                {lang === "id"
                  ? "Pilih 1 kebutuhan dan 1 kisaran budget di atas untuk melihat rekomendasi."
                  : "Pick 1 need and 1 budget range above to see the recommendation."}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

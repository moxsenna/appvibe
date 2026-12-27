import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import { buildWhatsAppUrl, getServiceMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import { cn } from "@/lib/cn";
import {
  ensureMotionPlugins,
  gsap,
  STUDIO_EASE,
  useMotionCapabilities,
} from "@/lib/motion";

type Tier = {
  id: "landing" | "company" | "system";
  name: string;
  price: string;
  note: string;
  timeline: string;
  serviceTitle: string;
  featured?: boolean;
  badge?: string;
  highlights: string[];
};

function tierData(lang: "id" | "en"): Tier[] {
  if (lang === "id") {
    return [
      {
        id: "landing",
        name: "Landing Page",
        price: "Rp499rb",
        note: "mulai dari 4 ratus ribuan",
        timeline: "< 7 hari · 2x revisi",
        serviceTitle: "Landing Page",
        highlights: [
          "1 halaman fokus konversi & CTA WhatsApp",
          "Mobile-first & tracking GTM/Pixel siap",
          "Cocok untuk iklan Meta/Google & event",
        ],
      },
      {
        id: "company",
        name: "Company Profile",
        price: "Rp2.500.000",
        note: "mulai dari 2,5 jutaan",
        timeline: "7–30 hari · 3x revisi",
        serviceTitle: "Website Company Profile",
        featured: true,
        badge: "Paling Populer",
        highlights: [
          "Multi-halaman (Layanan, Portfolio, FAQ, Kontak)",
          "Admin CMS agar mudah update mandiri",
          "Copywriting bisnis & struktur trust lengkap",
        ],
      },
      {
        id: "system",
        name: "Web App / Sistem",
        price: "By scope",
        note: "sesuai kebutuhan & kerumitan",
        timeline: "30–90 hari",
        serviceTitle: "Web App / Dashboard",
        highlights: [
          "Dashboard internal, CRM, ERP, atau portal mitra",
          "Database terstruktur, RBAC & workflow kustom",
          "Integrasi WhatsApp, payment & laporan PDF",
        ],
      },
    ];
  }
  return [
    {
      id: "landing",
      name: "Landing Page",
      price: "IDR 499k",
      note: "starting from four hundred thousands",
      timeline: "< 7 days · 2 revision rounds",
      serviceTitle: "Landing Page",
      highlights: [
        "Single conversion-focused page & WhatsApp CTA",
        "Mobile-first & GTM/Pixel tracking ready",
        "Built for paid ads & event campaigns",
      ],
    },
    {
      id: "company",
      name: "Company Profile",
      price: "IDR 2.5m",
      note: "starting from 2.5 million",
      timeline: "7–30 days · 3 revision rounds",
      serviceTitle: "Company Profile Website",
      featured: true,
      badge: "Most Popular",
      highlights: [
        "Multi-page site (Services, Portfolio, FAQ, Contact)",
        "Admin CMS so your team can self-update",
        "Structured business copy & trust architecture",
      ],
    },
    {
      id: "system",
      name: "Web App / System",
      price: "By scope",
      note: "scoped by needs & complexity",
      timeline: "30–90 days",
      serviceTitle: "Web App / Dashboard",
      highlights: [
        "Internal dashboard, CRM, ERP, or partner portal",
        "Structured database, RBAC & custom workflows",
        "WhatsApp, payment & automated PDF integrations",
      ],
    },
  ];
}

type ScopeCell = boolean | string | { id: string; en: string };

type ScopeRow = {
  label: { id: string; en: string };
  landing: ScopeCell;
  company: ScopeCell;
  system: ScopeCell;
};

const SCOPE_MATRIX: ScopeRow[] = [
  {
    label: { id: "Estimasi pengerjaan", en: "Delivery timeline" },
    landing: { id: "< 7 hari", en: "< 7 days" },
    company: { id: "7–30 hari", en: "7–30 days" },
    system: { id: "30–90 hari", en: "30–90 days" },
  },
  {
    label: { id: "Putaran revisi", en: "Revision rounds" },
    landing: "2×",
    company: "3×",
    system: "Sprint-based",
  },
  {
    label: { id: "Admin CMS / Database", en: "Admin CMS / Database" },
    landing: false,
    company: true,
    system: true,
  },
  {
    label: { id: "Hak akses & role pengguna", en: "Role-based access (RBAC)" },
    landing: false,
    company: false,
    system: true,
  },
  {
    label: { id: "CTA WhatsApp & Pixel/GTM", en: "WhatsApp CTA & Pixel/GTM" },
    landing: true,
    company: true,
    system: true,
  },
  {
    label: { id: "Garansi bug 30 hari & source code", en: "30-day warranty & source code" },
    landing: true,
    company: true,
    system: true,
  },
];

function CellValue({
  val,
  lang,
  highlight = false,
}: {
  val: ScopeCell;
  lang: "id" | "en";
  highlight?: boolean;
}) {
  if (val === true) {
    return (
      <span
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center rounded-full",
          highlight
            ? "bg-mint-glow/20 text-mint-glow"
            : "bg-editorial-paper text-teal-ink",
        )}
      >
        <Check
          className="h-3.5 w-3.5"
          aria-label={lang === "id" ? "Termasuk" : "Included"}
        />
      </span>
    );
  }
  if (val === false) {
    return (
      <Minus
        className={cn(
          "mx-auto h-4 w-4",
          highlight ? "text-[#94A8B3]" : "text-av-secondary/70",
        )}
        aria-label={lang === "id" ? "Tidak termasuk" : "Not included"}
      />
    );
  }
  const text = typeof val === "string" ? val : val[lang];
  return (
    <span
      className={cn(
        "font-mono text-xs font-medium",
        highlight ? "text-mint-glow" : "text-av-ink",
      )}
    >
      {text}
    </span>
  );
}

export function ServicesPricing() {
  const { lang } = useLang();
  const items = tierData(lang);
  const [showCompare, setShowCompare] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);
  const { canAnimate } = useMotionCapabilities();

  useLayoutEffect(() => {
    const el = gridRef.current;
    if (!el || !canAnimate) return;

    ensureMotionPlugins();
    const cards = el.querySelectorAll<HTMLElement>("[data-pricing-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: STUDIO_EASE,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        },
      );
    }, gridRef);

    return () => {
      ctx.revert();
    };
  }, [canAnimate]);

  return (
    <section
      id="harga"
      aria-label={lang === "id" ? "Harga mulai dari" : "Starting prices"}
      className="scroll-mt-20 border-t border-av-border bg-editorial-paper"
    >
      <Container className="py-14 lg:py-20">
        <SectionHeader
          eyebrow={lang === "id" ? "Harga mulai dari" : "Starting prices"}
          title={
            lang === "id"
              ? "Transparan sejak awal, tanpa paket kaku"
              : "Transparent upfront, no rigid packages"
          }
          description={
            lang === "id"
              ? "Angka panduan — scope final disesuaikan tahap bisnis Anda. Pembayaran termin 50% DP dan 50% pelunasan."
              : "Guide figures — final scope follows your business stage. Split 50% deposit and 50% on delivery."
          }
        />

        <div ref={gridRef} className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((tier) => {
            const waUrl = buildWhatsAppUrl(
              getServiceMessage(lang, tier.serviceTitle),
            );
            const isFeatured = Boolean(tier.featured);
            return (
              <InteractivePlate
                key={tier.id}
                data-pricing-card=""
                data-surface={isFeatured ? "obsidian" : "light"}
                accent={isFeatured ? "mint" : "petrol"}
                maxTilt={3.2}
                className={cn(
                  "flex h-full flex-col rounded-xl border p-6 shadow-card sm:p-7",
                  isFeatured
                    ? "border-mint-rim/40 bg-obsidian text-[#F6F7F8] shadow-[0_24px_60px_-24px_rgba(13,17,22,0.7)]"
                    : "border-av-border bg-av-surface text-av-ink",
                )}
              >
                <div className="relative z-20 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={cn(
                        "font-onest text-base font-bold",
                        isFeatured ? "text-[#F6F7F8]" : "text-av-ink",
                      )}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded border border-mint-glow/40 bg-mint-glow/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-mint-glow">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={cn(
                      "mt-3 font-onest text-display-md font-bold tracking-tight",
                      isFeatured ? "text-mint-glow" : "text-av-ink",
                    )}
                  >
                    {tier.price}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      isFeatured ? "text-[#CBD5DC]" : "text-av-secondary",
                    )}
                  >
                    {tier.note}
                  </p>
                  <p
                    className={cn(
                      "mt-2 font-mono text-[11px] uppercase tracking-[0.1em]",
                      isFeatured ? "text-mint-rim" : "text-teal-ink",
                    )}
                  >
                    {tier.timeline}
                  </p>

                  <ul
                    className={cn(
                      "mt-5 flex-1 space-y-2.5 border-t pt-5 text-sm",
                      isFeatured
                        ? "border-mint-rim/15 text-[#CBD5DC]"
                        : "border-av-border-soft text-av-secondary",
                    )}
                  >
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            isFeatured ? "text-mint-glow" : "text-teal-ink",
                          )}
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <MagneticButton className="mt-6 w-full">
                    <Button
                      href={waUrl}
                      variant={isFeatured ? "primary" : "secondary"}
                      surface={isFeatured ? "dark" : "light"}
                      size="md"
                      data-cursor="cta"
                      className={cn(
                        "w-full",
                        isFeatured
                          ? "border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                          : "border-av-border hover:border-petrol",
                      )}
                      onClick={() =>
                        trackEvent("cta_whatsapp_click", {
                          location: "services_pricing",
                          service: tier.serviceTitle,
                        })
                      }
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden />
                      {lang === "id" ? "Tanya paket ini" : "Ask about this plan"}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Button>
                  </MagneticButton>
                </div>
              </InteractivePlate>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-av-border bg-av-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-ink">
                {lang === "id"
                  ? "Perbandingan Scope & Deliverable"
                  : "Scope & Deliverable Comparison"}
              </p>
              <p className="mt-1 text-sm text-av-secondary">
                {lang === "id"
                  ? "Bandingkan cakupan dasar sebelum memilih titik mulai."
                  : "Compare baseline coverage before picking your starting point."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCompare((v) => !v)}
              aria-expanded={showCompare}
              className="rounded-md border border-av-border bg-editorial-paper px-3.5 py-2 font-mono text-xs font-medium text-petrol transition-colors hover:border-petrol"
            >
              {showCompare
                ? lang === "id"
                  ? "Sembunyikan tabel"
                  : "Hide matrix"
                : lang === "id"
                  ? "Bandingkan paket"
                  : "Compare plans"}
            </button>
          </div>

          {showCompare && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-av-border text-xs font-semibold uppercase tracking-wider text-av-secondary">
                    <th className="py-3 pr-4">
                      {lang === "id" ? "Komponen" : "Deliverable"}
                    </th>
                    <th className="px-4 py-3 text-center text-av-ink">
                      Landing Page
                    </th>
                    <th className="rounded-t-lg bg-obsidian px-4 py-3 text-center text-mint-glow">
                      Company Profile
                    </th>
                    <th className="px-4 py-3 text-center text-av-ink">
                      {lang === "id" ? "Web App / Sistem" : "Web App / System"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-av-border-soft">
                  {SCOPE_MATRIX.map((row) => (
                    <tr key={row.label.en}>
                      <td className="py-3.5 pr-4 font-medium text-av-ink">
                        {row.label[lang]}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.landing} lang={lang} />
                      </td>
                      <td className="bg-obsidian px-4 py-3.5 text-center">
                        <CellValue val={row.company} lang={lang} highlight />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.system} lang={lang} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

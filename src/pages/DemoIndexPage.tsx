import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layout,
  MessageCircle,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DemoFilter } from "@/components/demos/DemoFilter";
import { DemoGrid } from "@/components/demos/DemoGrid";
import { AppVibeDemoBanner } from "@/components/demos/AppVibeDemoBanner";
import { InteractivePlate } from "@/components/portfolio/InteractivePlate";
import { AmbientHorizonLayer } from "@/components/portfolio/ShaderSpotlightMedia";
import { demos, filterDemoItems } from "@/lib/demos";
import { routes } from "@/lib/routes";
import { buildWhatsAppUrl, getDefaultConsultationMessage } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { usePageMeta } from "@/i18n/use-page-meta";
import { useLang } from "@/i18n/use-lang";
import type { DemoCategory } from "@/types/demo";

const FAQ_ID = [
  {
    question: "Apakah demo ini adalah website sungguhan?",
    answer:
      "Demo adalah simulasi interaktif yang menampilkan struktur, tone, dan alur website jadi untuk niche tertentu — kecuali entri berlabel Client Project (Digicubes × SR12) yang merupakan platform produksi nyata.",
  },
  {
    question: "Apakah saya bisa ubah isi demo untuk bisnis saya?",
    answer:
      "Bisa. Demo adalah titik awal diskusi. Setelah konsultasi, kami sesuaikan struktur, copy, dan tone agar relevan dengan bisnis, industri, dan target pasar Anda.",
  },
  {
    question: "Berapa biaya untuk membuat website seperti demo?",
    answer:
      "Tergantung scope dan kompleksitas. Konsultasikan kebutuhan Anda via WhatsApp — kami bantu rekomendasikan struktur yang paling masuk akal untuk tahap bisnis Anda saat ini.",
  },
  {
    question: "Apakah demo bisa dipakai untuk presentasi ke tim atau partner?",
    answer:
      "Bisa. Demo dan studi kasus adalah alat bantu untuk menunjukkan visi produk ke tim internal, partner, atau calon investor. Kami sarankan tetap memberi konteks bahwa ini mockup.",
  },
];

const FAQ_EN = [
  {
    question: "Are these demos real websites?",
    answer:
      "Each demo is an interactive simulation showing the structure, tone, and flow of a finished website for a specific niche — except entries marked Client Project (Digicubes × SR12), which is a live production client platform.",
  },
  {
    question: "Can the demo content be tailored to my business?",
    answer:
      "Yes. The demo is a starting point. After the consultation we adapt the structure, copy, and tone so they fit your business, industry, and audience.",
  },
  {
    question: "How much does a website like this cost?",
    answer:
      "It depends on scope and complexity. Reach out on WhatsApp and we'll recommend a structure that makes sense for where your business is today.",
  },
  {
    question: "Can I share these demos with my team or partners?",
    answer:
      "Yes. The demos and case studies help you align internal teams, partners, or potential investors on the product vision. We suggest mentioning that these are mockups.",
  },
];

export function DemoIndexPage() {
  const [activeCategory, setActiveCategory] = useState<DemoCategory | "all">(
    "all",
  );
  const [searchQuery, setSearchQuery] = useState("");

  usePageMeta("demoIndex", "demo");
  const { lang, dict } = useLang();
  const { common, pages } = dict;

  const filteredItems = useMemo(
    () => filterDemoItems(demos, activeCategory, searchQuery, lang),
    [activeCategory, searchQuery, lang],
  );

  const interactiveItems = useMemo(
    () => filteredItems.filter((d) => d.kind === "interactive"),
    [filteredItems],
  );
  const templateItems = useMemo(
    () => filteredItems.filter((d) => d.kind === "template"),
    [filteredItems],
  );

  const interactiveTotal = useMemo(
    () => demos.filter((d) => d.kind === "interactive").length,
    [],
  );
  const templateTotal = useMemo(
    () => demos.filter((d) => d.kind === "template").length,
    [],
  );

  const whatsappUrl = buildWhatsAppUrl(getDefaultConsultationMessage(lang));
  const faqItems = lang === "id" ? FAQ_ID : FAQ_EN;

  const heroTitle =
    lang === "id"
      ? `Coba langsung ${demos.length} website bisnis & sistem ERP yang siap beroperasi`
      : `Experience ${demos.length} production-style business websites & ERP demos firsthand`;

  const heroDescription =
    lang === "id"
      ? `${interactiveTotal} aplikasi React interaktif (termasuk simulasi Custom ERP manufaktur & operasional) plus ${templateTotal} website HTML produksi lengkap per industri — dari company profile, klinik, properti, hingga portal kemitraan klien nyata.`
      : `${interactiveTotal} interactive React apps (including custom manufacturing & operational ERP simulations) plus ${templateTotal} production-style HTML industry websites — from consulting and clinics to property and a live client partner portal.`;

  return (
    <PageShell>
      <PageHero
        eyebrow={pages.demoIndex.hero.eyebrow}
        title={heroTitle}
        description={heroDescription}
      >
        <div className="flex flex-wrap gap-3">
          <MagneticButton>
            <Button
              href={whatsappUrl}
              surface="dark"
              size="lg"
              data-cursor="cta"
              className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
              onClick={() =>
                trackEvent("cta_whatsapp_click", { location: "demo_index_hero" })
              }
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {common.cta.consult}
            </Button>
          </MagneticButton>
          <Button
            href="#demo-list"
            variant="secondary"
            surface="dark"
            size="lg"
            data-cursor="demo"
            className="border border-mint-rim/30 bg-petrol-deep text-[#F6F7F8] hover:border-mint-glow/60 hover:bg-petrol"
          >
            {common.cta.seeAllDemos}
          </Button>
        </div>
      </PageHero>

      <section className="border-t border-av-border bg-av-surface">
        <Container className="py-8 lg:py-12">
          <AppVibeDemoBanner variant="inline" />

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <InteractivePlate
              accent="mint"
              maxTilt={2.5}
              liftY={-3}
              data-surface="obsidian"
              className="flex h-full flex-col justify-between rounded-xl border border-mint-rim/25 bg-obsidian p-5 text-[#F6F7F8]"
            >
              <div className="relative z-20 flex h-full flex-col justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded border border-mint-glow/35 bg-mint-glow/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-mint-glow">
                    <ShieldCheck className="h-3 w-3 text-mint-rim" aria-hidden />
                    Client Production
                  </span>
                  <h2 className="mt-2 font-onest text-base font-bold text-[#F6F7F8]">
                    Digicubes × SR12 KHALIFA
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5DC]">
                    {lang === "id"
                      ? "Portal kemitraan, grosir 5 jenjang & LMS produksi nyata (sr12inkubatorbisnis.com)."
                      : "Live production partner portal, 5-tier wholesale & LMS."}
                  </p>
                </div>
                <Link
                  to={routes.demoDetail(lang, "digicubes-sr12")}
                  data-cursor="demo"
                  onClick={() =>
                    trackEvent("demo_open", {
                      slug: "digicubes-sr12",
                      location: "demo_index_spotlight",
                    })
                  }
                  className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-1.5 rounded-md bg-mint-glow px-3.5 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-[#B8DDE4]"
                >
                  {lang === "id" ? "Buka Simulasi" : "Open Simulation"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </InteractivePlate>

            <InteractivePlate
              accent="petrol"
              maxTilt={2.5}
              liftY={-3}
              data-surface="obsidian"
              className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-cyan-400/30 bg-obsidian p-5 text-[#F6F7F8] transition-colors hover:border-cyan-400/50"
            >
              <div className="relative z-20 flex h-full min-w-0 flex-col justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-300">
                    <Cpu className="h-3 w-3" aria-hidden />
                    {lang === "id" ? "Custom ERP · 8 Divisi" : "Custom ERP · 8 Divisions"}
                  </span>
                  <h2 className="mt-2 font-onest text-base font-bold text-[#F6F7F8]">
                    PT SuryaBeku Rekayasa Nusantara
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5DC]">
                    {lang === "id"
                      ? "7 BOM manufaktur pendingin surya, QC LiFePO4, IoT Cold-Chain & PPh 0,5% / PKP."
                      : "7 solar cold-chain BOMs, LiFePO4 QC, IoT telemetry & PP 55/2022 / PKP tax."}
                  </p>
                </div>
                <Link
                  to={routes.demoDetail(lang, "suryabeku-erp")}
                  data-cursor="demo"
                  onClick={() =>
                    trackEvent("demo_open", {
                      slug: "suryabeku-erp",
                      location: "demo_index_erp_spotlight",
                    })
                  }
                  className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-1.5 rounded-md border border-cyan-400/45 bg-cyan-400/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/25"
                >
                  {lang === "id" ? "Coba SuryaBeku ERP" : "Try SuryaBeku ERP"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </InteractivePlate>

            <InteractivePlate
              accent="amber"
              maxTilt={2.5}
              liftY={-3}
              data-surface="obsidian"
              className="flex h-full flex-col justify-between rounded-xl border border-amber-400/30 bg-obsidian p-5 text-[#F6F7F8] md:col-span-2 lg:col-span-1"
            >
              <div className="relative z-20 flex h-full flex-col justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-300">
                    <Cpu className="h-3 w-3" aria-hidden />
                    Custom UMKM ERP
                  </span>
                  <h2 className="mt-2 font-onest text-base font-bold text-[#F6F7F8]">
                    CV Nusantara Roastery ERP
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5DC]">
                    {lang === "id"
                      ? "8 BOM manufaktur, batch QC, margin B2B/B2C & PPh Final 0,5% (PP 55/2022)."
                      : "8-BOM manufacturing, batch QC, B2B/B2C margin & 0.5% PPh Final."}
                  </p>
                </div>
                <Link
                  to={routes.demoDetail(lang, "nusantara-roastery-erp")}
                  data-cursor="demo"
                  onClick={() =>
                    trackEvent("demo_open", {
                      slug: "nusantara-roastery-erp",
                      location: "demo_index_erp_spotlight",
                    })
                  }
                  className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25"
                >
                  {lang === "id" ? "Coba ERP" : "Try ERP"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </InteractivePlate>
          </div>
        </Container>
      </section>

      <section
        id="demo-list"
        className="scroll-mt-20 border-t border-av-border bg-editorial-paper"
      >
        <Container className="py-14 lg:py-20">
          <SectionHeader
            eyebrow={lang === "id" ? "Etalase Website" : "Website Catalogue"}
            title={
              lang === "id"
                ? "Pilih website yang paling mirip dengan bisnis Anda"
                : "Pick the website closest to your business"
            }
            description={
              lang === "id"
                ? `${interactiveTotal} website & aplikasi React interaktif di atas dan ${templateTotal} website HTML produksi lengkap per industri. Filter atau cari sesuai kebutuhan Anda.`
                : `${interactiveTotal} multi-view interactive React websites & apps first, followed by ${templateTotal} production-style HTML business websites by industry.`
            }
          />
          <div className="mt-8">
            <DemoFilter
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              resultCount={filteredItems.length}
              onCategoryChange={setActiveCategory}
              onSearchChange={setSearchQuery}
            />
          </div>
          {interactiveItems.length > 0 && (
            <div className="mt-10">
              <div className="mb-5 flex items-center justify-between border-b border-av-border pb-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-petrol">
                  {lang === "id"
                    ? `Aplikasi & Website React Interaktif · ${interactiveItems.length}`
                    : `Interactive React Apps & Websites · ${interactiveItems.length}`}
                </h3>
                <span className="font-mono text-[11px] font-medium text-teal-ink">
                  MULTI-VIEW
                </span>
              </div>
              <DemoGrid items={interactiveItems} />
            </div>
          )}
          {templateItems.length > 0 && (
            <div className="mt-14">
              <div className="mb-5 border-b border-av-border pb-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-petrol">
                  {lang === "id"
                    ? `Website Industri & Simulasi · ${templateItems.length}`
                    : `Industry & Simulation Websites · ${templateItems.length}`}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-av-secondary">
                  {lang === "id"
                    ? "Website HTML produksi lengkap dengan alur interaktif per industri (kalkulator, katalog, booking, reader, dan simulasi portal)."
                    : "Production-style HTML business websites with domain-specific interactive flows (calculators, catalogs, booking, readers, and portal simulations)."}
                </p>
              </div>
              <DemoGrid items={templateItems} />
            </div>
          )}
          {filteredItems.length === 0 && (
            <p className="mt-10 text-center text-sm text-av-secondary">
              {lang === "id"
                ? "Tidak ada demo yang cocok dengan filter."
                : "No demos match this filter."}
            </p>
          )}
        </Container>
      </section>

      <section className="border-t border-av-border bg-av-surface">
        <Container className="py-14 lg:py-20">
          <SectionHeader
            eyebrow={
              lang === "id" ? "Kenapa Demo Interaktif" : "Why interactive demos"
            }
            title={
              lang === "id"
                ? "Calon klien tidak perlu membayangkan — mereka bisa merasakan"
                : "Prospects don't have to imagine — they can feel it"
            }
            description={
              lang === "id"
                ? "Demo membantu menunjukkan visi produk secara konkret, sehingga diskusi konsultasi bisa langsung masuk ke scope dan detail, bukan ke ekspektasi abstrak."
                : "Demos make the product vision concrete, so the consultation goes straight to scope and detail instead of abstract expectations."
            }
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal delay={0}>
              <FeatureCard
                title={
                  lang === "id"
                    ? "Desain manual per niche"
                    : "Designed by niche"
                }
                description={
                  lang === "id"
                    ? "Setiap demo dirancang khusus untuk industri tertentu — bukan template generik yang dipaksakan ke semua klien."
                    : "Each demo is built for a specific industry — never a generic template stretched across every client."
                }
                icon={Layout}
              />
            </Reveal>
            <Reveal delay={90}>
              <FeatureCard
                title={
                  lang === "id" ? "Mock data realistis" : "Realistic mock data"
                }
                description={
                  lang === "id"
                    ? "Data contoh membantu calon klien membayangkan konten dan struktur untuk bisnis mereka sendiri."
                    : "Sample data helps prospects picture the content and structure for their own business."
                }
                icon={Monitor}
              />
            </Reveal>
            <Reveal delay={180}>
              <FeatureCard
                title={
                  lang === "id"
                    ? "Responsif di semua perangkat"
                    : "Responsive across devices"
                }
                description={
                  lang === "id"
                    ? "Desktop, tablet, dan mobile — demo tetap rapi agar calon klien bisa membuka dari mana saja."
                    : "Desktop, tablet, and mobile — the demos stay clean wherever the prospect opens them."
                }
                icon={Smartphone}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-av-border bg-editorial-paper">
        <Container className="py-14 lg:py-20">
          <SectionHeader
            eyebrow={lang === "id" ? "Pertanyaan umum" : "Frequently asked"}
            title={
              lang === "id"
                ? "Yang sering ditanyakan soal demo interaktif"
                : "Common questions about the interactive demos"
            }
          />
          <div className="mt-8 max-w-3xl divide-y divide-av-border-soft rounded-xl border border-av-border bg-av-surface px-6">
            {faqItems.map((item) => (
              <div key={item.question} className="py-5">
                <p className="text-[15px] font-semibold text-av-ink">
                  {item.question}
                </p>
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-av-secondary">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        data-surface="obsidian"
        className="relative overflow-x-clip border-t border-mint-rim/20 bg-obsidian bg-obsidian-radial text-[#F6F7F8]"
      >
        <div
          aria-hidden="true"
          className="bg-arch-grid pointer-events-none absolute inset-0 opacity-75"
        />
        <AmbientHorizonLayer intensity={0.55} />
        <Container className="relative z-10 py-14 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="font-onest text-display-md font-bold tracking-tight text-[#F6F7F8]">
              {lang === "id"
                ? "Sudah menemukan demo yang paling cocok?"
                : "Found the demo that fits?"}
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#CBD5DC]">
              {lang === "id"
                ? "Ceritakan bisnis Anda — kami bantu rekomendasikan struktur, scope, dan tone yang paling pas untuk tahap bisnis Anda saat ini."
                : "Tell us about your business — we'll recommend the structure, scope, and tone that fit where you stand today."}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <MagneticButton>
                <Button
                  href={whatsappUrl}
                  surface="dark"
                  size="lg"
                  data-cursor="cta"
                  className="border border-mint-glow/80 bg-mint-glow text-obsidian hover:bg-[#B8DDE4]"
                  onClick={() =>
                    trackEvent("cta_whatsapp_click", {
                      location: "demo_index_final_cta",
                    })
                  }
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  {common.cta.consult}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
              </MagneticButton>
              <Button
                href="#demo-list"
                variant="secondary"
                surface="dark"
                size="lg"
                data-cursor="demo"
                className="border border-mint-rim/30 bg-petrol-deep text-[#F6F7F8] hover:border-mint-glow/60 hover:bg-petrol"
              >
                {lang === "id" ? "Lihat Demo Lagi" : "See demos again"}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}

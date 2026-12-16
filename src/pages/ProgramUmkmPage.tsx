import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Video,
} from "lucide-react";
import {
  DELIVERABLE_GROUPS,
  PROCESS_STEPS,
  PROGRAM_UMKM_QUOTA,
  UMKM_CATEGORIES,
  UMKM_FAQS,
  UMKM_PACKAGES,
  type UmkmPackage,
} from "@/data/programUmkm";
import { useLang } from "@/i18n/use-lang";
import { routes } from "@/lib/routes";
import { applyPageMeta } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function buildPackageWaUrl(pkgName: string, price: string) {
  return buildWhatsAppUrl(
    `Halo AppVibe Studio, saya tertarik dengan Program Bantu UMKM (${pkgName} - ${price}). Boleh jadwalkan Google Meet 1-on-1 untuk bedah kebutuhan bisnis saya?`,
  );
}

export function ProgramUmkmPage() {
  const { lang } = useLang();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ownerName, setOwnerName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [selectedPkg, setSelectedPkg] = useState<UmkmPackage["id"]>("bundle");

  useEffect(() => {
    applyPageMeta(
      {
        id: {
          title: "Program Bantu UMKM: Website + Google Ads Terima Beres",
          description:
            "Program pendampingan UMKM terima beres: Google Meet 1-on-1 bedah bisnis, pembuatan website siap jualan, ads creative, dan setup Google Ads tertarget.",
        },
        en: {
          title: "UMKM Growth Program: Done-for-You Website + Google Ads",
          description:
            "Done-for-you UMKM growth program: 1-on-1 Google Meet business breakdown, conversion website, ads creative, and targeted Google Ads setup.",
        },
        paths: {
          id: "/program-umkm",
          en: "/en/umkm-program",
        },
      },
      lang,
    );
  }, [lang]);

  const handleMiniFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkgObj = UMKM_PACKAGES.find((p) => p.id === selectedPkg);
    const pkgLabel = pkgObj ? `${pkgObj.name} (${pkgObj.price})` : "Bundle Google Ads + Website (Rp 3jt)";
    const msg = [
      "Halo AppVibe Studio, saya mau daftar Program Bantu UMKM.",
      ownerName.trim() ? `Nama / Usaha: ${ownerName.trim()}` : null,
      businessType.trim() ? `Bidang Usaha: ${businessType.trim()}` : null,
      `Pilihan Paket: ${pkgLabel}`,
      "Mohon info jadwal Google Meet 1-on-1 untuk bedah kebutuhan bisnis saya.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const quickMeetUrl = buildWhatsAppUrl(
    "Halo AppVibe Studio, saya tertarik ikut Program Bantu UMKM. Saya ingin jadwalkan Google Meet 1-on-1 untuk bedah kebutuhan bisnis saya.",
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-av-ink antialiased selection:bg-teal-ink selection:text-white">
      {/* Top Promo / Quota Bar */}
      <div className="bg-[#131A22] px-4 py-2.5 text-center text-xs font-medium text-white sm:text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[#93C4CD]">
            <Clock className="h-3.5 w-3.5" />
            <span>{PROGRAM_UMKM_QUOTA.bannerText}</span>
          </span>
          <a
            href="#paket"
            className="inline-flex items-center gap-1 font-semibold text-white underline decoration-[#7FB3BC] underline-offset-4 hover:text-[#93C4CD]"
          >
            Lihat Pilihan Paket
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Minimal Sticky LP Header */}
      <header className="sticky top-0 z-40 border-b border-av-border-soft bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to={routes.home(lang)}
              className="font-grotesk text-lg font-bold tracking-tight text-av-ink"
            >
              AppVibe<span className="text-teal-ink">.</span>
            </Link>
            <span className="hidden rounded-full border border-teal-ink/20 bg-teal-ink/10 px-2.5 py-0.5 text-xs font-medium text-teal-ink sm:inline-block">
              Program Bantu UMKM
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-av-secondary md:flex">
            <a href="#rincian" className="transition-colors hover:text-av-ink">
              Yang Didapat
            </a>
            <a href="#paket" className="transition-colors hover:text-av-ink">
              Pilihan Paket
            </a>
            <a href="#alur" className="transition-colors hover:text-av-ink">
              Alur Kerja
            </a>
            <a href="#faq" className="transition-colors hover:text-av-ink">
              FAQ
            </a>
          </nav>

          <a
            href="#daftar"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-ink px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#234950] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Konsultasi 1-on-1</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-av-border-soft bg-gradient-to-b from-[#F1F5F6] to-[#FAF9F6] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-ink/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-ink shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Program Partner Tumbuh UMKM • Terima Beres • Tanpa Istilah Teknis</span>
              </div>

              <h1 className="font-display text-[1.95rem] font-semibold leading-[1.15] tracking-tight text-av-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Produk Anda Sudah Bagus — Saatnya Pembeli Lebih Mudah{" "}
                <span className="italic text-teal-ink">Menemukannya di Google</span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-av-secondary sm:text-lg">
                Kami bantu buatkan <strong>Website siap jualan</strong> sekaligus pasang iklan{" "}
                <strong>Google Ads yang tertarget</strong>, lengkap dengan sesi{" "}
                <strong>Google Meet 1-on-1</strong> untuk bedah kebutuhan bisnis Anda. Semua
                disiapkan terima beres dalam satu program pendampingan.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href="#paket"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-ink px-7 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[#234950] sm:w-auto"
                >
                  <span>Lihat Pilihan Paket</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={quickMeetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-av-border bg-white px-6 py-3.5 text-base font-semibold text-av-ink transition hover:border-teal-ink/40 hover:bg-[#F1F5F6] sm:w-auto"
                >
                  <Video className="h-4 w-4 text-teal-ink" />
                  <span>Jadwalkan Google Meet 1-on-1</span>
                </a>
              </div>

              <p className="mt-3 text-xs text-av-muted">
                Tanpa komitmen di awal • Tanya-tanya dulu gratis via WhatsApp
              </p>
            </div>

            {/* 4 Key Value Pillars */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Video,
                  title: "Google Meet 1-on-1",
                  desc: "Bedah kebutuhan bisnis, margin, & target pembeli secara personal sebelum eksekusi.",
                },
                {
                  icon: Globe,
                  title: "Website Siap Order WA",
                  desc: "Tampilan rapi di HP, loading cepat, dan tombol WhatsApp langsung terukur.",
                },
                {
                  icon: Target,
                  title: "Ads Creative & Keyword",
                  desc: "Dibuatkan materi iklan & riset kata kunci pembeli agar saldo iklan tidak boncos.",
                },
                {
                  icon: ShieldCheck,
                  title: "100% Milik Anda",
                  desc: "Akun iklan & website atas nama bisnis Anda. Tanpa mark-up saldo iklan.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-av-border-soft bg-white p-5 shadow-card"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-ink/10 text-teal-ink">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-sm font-bold text-av-ink">{item.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-av-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cocok Untuk Usaha Apa Saja (Konsep 2: Human-Centered) */}
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-ink">
                Siapa yang Cocok?
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-av-ink sm:text-4xl">
                Dirancang untuk UMKM yang Pembelinya Aktif Mencari di Google
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-av-secondary sm:text-base">
                Saat orang butuh cepat—entah itu katering, servis AC, konveksi, atau supplier—mereka
                mengetiknya di Google. Di sanalah usaha Anda harus muncul.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {UMKM_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-av-border-soft bg-white p-5 transition hover:border-teal-ink/30 hover:shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-ink" />
                    <div>
                      <h3 className="text-base font-bold text-av-ink">{cat.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-av-secondary">
                        {cat.examples}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rincian Penawaran Lengkap */}
        <section id="rincian" className="border-y border-av-border-soft bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-ink">
                Rincian Pendampingan
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-av-ink sm:text-4xl">
                Apa Saja yang Kami Kerjakan untuk Anda?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-av-secondary sm:text-base">
                Semua dikerjakan secara terstruktur dari nol hingga tayang—anda tidak perlu pusing
                memikirkan desain, copywriting, maupun pengaturan teknis iklan.
              </p>
            </div>

            <div className="mt-12 space-y-8">
              {DELIVERABLE_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-3xl border border-av-border-soft bg-[#FAF9F6] p-4 sm:p-6 lg:p-8"
                >
                  <div className="mb-6 border-b border-av-border-soft pb-5">
                    <span className="inline-block rounded-full bg-teal-ink/10 px-3 py-1 font-mono text-xs font-semibold text-teal-ink">
                      {group.stepLabel}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-av-ink">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-av-secondary">{group.subtitle}</p>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-av-border-soft bg-white p-5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-semantic-success/15 text-semantic-success">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-av-ink sm:text-base">
                              {item.title}
                            </h4>
                            <p className="mt-1.5 text-xs leading-relaxed text-av-secondary sm:text-sm">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & Price Anchoring Section (Konsep 3 + Decoy 2,5jt vs 2,5jt vs Bundle 3jt) */}
        <section id="paket" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-ink">
                Pilihan Paket Program
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-av-ink sm:text-4xl">
                Pilih Paket yang Paling Masuk Akal untuk Bisnis Anda
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-av-secondary sm:text-base">
                Jika diambil terpisah, Paket Google Ads (Rp 2,5jt/bln) + Paket Website UMKM (Rp
                2,5jt) totalnya{" "}
                <span className="font-bold text-av-ink line-through decoration-rose-500 decoration-2">
                  Rp 5.000.000
                </span>
                . Lewat Program Bantu UMKM, Anda cukup bayar{" "}
                <strong className="text-teal-ink">Rp 3.000.000</strong> untuk keduanya.
              </p>
            </div>

            {/* Price Anchor Callout */}
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-teal-ink/25 bg-[#F1F5F6] px-4 py-4 text-center sm:px-5">
              <p className="text-xs leading-relaxed font-medium text-av-ink sm:text-sm">
                <span className="mb-1.5 mr-2 inline-block rounded-full bg-teal-ink px-2.5 py-0.5 text-xs font-bold text-white sm:mb-0">
                  {PROGRAM_UMKM_QUOTA.anchorSaving}
                </span>
                <strong>
                  Paket Hemat = Paket Google Ads (2,5jt/bln) + Paket Website UMKM (2,5jt)
                </strong>{" "}
                — dari{" "}
                <span className="font-bold line-through decoration-rose-500 decoration-2">
                  Rp 5jt
                </span>{" "}
                jadi <strong>Rp 3jt</strong> saja!
              </p>
            </div>

            {/* 3 Pricing Cards */}
            <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {UMKM_PACKAGES.map((pkg) => {
                const isBundle = Boolean(pkg.highlighted);
                return (
                  <div
                    key={pkg.id}
                    className={`relative flex flex-col rounded-3xl p-5 sm:p-7 ${
                      isBundle
                        ? "order-first border-2 border-teal-ink bg-[#131A22] text-white shadow-xl md:col-span-2 lg:order-none lg:col-span-1 lg:-my-3 lg:py-9"
                        : "border border-av-border bg-white text-av-ink shadow-card"
                    }`}
                  >
                    {pkg.badge && (
                      <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#93C4CD] px-3 py-1 text-[11px] font-bold tracking-wide text-[#0D1116]">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>{pkg.badge}</span>
                      </div>
                    )}

                    <h3 className="font-display text-2xl font-semibold">{pkg.name}</h3>
                    {isBundle && (
                      <div className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-semibold text-[#93C4CD]">
                        <span>Paket Google Ads (2,5jt) + Paket Website UMKM (2,5jt)</span>
                      </div>
                    )}
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isBundle ? "text-av-dark-body" : "text-av-secondary"
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div className="mt-6 border-b border-current/10 pb-6">
                      {pkg.originalPrice && (
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-av-dark-muted">
                            Harga normal:
                          </span>
                          <span className="font-grotesk text-lg font-bold text-white/85 line-through decoration-rose-400 decoration-2 sm:text-xl">
                            {pkg.originalPrice}
                          </span>
                          <span className="rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#0D1116]">
                            Hemat Rp 2jt
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="font-grotesk text-3xl font-bold tracking-tight sm:text-4xl">
                          {pkg.price}
                        </span>
                        <span
                          className={`text-xs ${
                            isBundle ? "text-av-dark-muted" : "text-av-muted"
                          }`}
                        >
                          {pkg.pricePeriod}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 flex-1 space-y-3">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isBundle ? "text-[#93C4CD]" : "text-teal-ink"
                            }`}
                          />
                          <span className={isBundle ? "text-av-dark-body" : "text-av-text"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className={`mt-5 rounded-xl px-3.5 py-2.5 text-xs ${
                        isBundle
                          ? "bg-white/10 text-[#93C4CD]"
                          : "bg-[#FAF9F6] text-av-muted"
                      }`}
                    >
                      {pkg.note}
                    </p>

                    <a
                      href={buildPackageWaUrl(pkg.name, pkg.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
                        isBundle
                          ? "bg-[#93C4CD] text-[#0D1116] hover:bg-[#7FB3BC]"
                          : "bg-av-ink text-white hover:bg-teal-ink"
                      }`}
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-center text-xs text-av-muted">
              *Catatan transparan: Paket Google Ads (Rp 2,5jt/bulan) dan Paket Hemat (Rp 3jt)
              adalah biaya jasa setup, pembuatan website, ads creative & pengelolaan — belum
              termasuk saldo iklan harian Google Ads yang dibayarkan langsung oleh pemilik usaha ke
              akun Google Ads masing-masing.
            </p>
          </div>
        </section>

        {/* Simulasi Sebelum vs Sesudah (Konsep 2) */}
        <section className="border-y border-av-border-soft bg-[#F1F5F6] py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-semibold text-av-ink">
                Perubahan Nyata yang Dirasakan UMKM
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-av-border bg-white p-6 sm:p-8">
                <span className="inline-block rounded-full bg-av-canvas px-3 py-1 text-xs font-semibold text-av-muted">
                  Sebelum Ikut Program
                </span>
                <ul className="mt-5 space-y-3.5 text-sm text-av-secondary">
                  <li>• Hanya mengandalkan sosmed atau mulut ke mulut, orderan naik-turun.</li>
                  <li>• Saat orang mencari jasa/produk Anda di Google, yang muncul malah kompetitor.</li>
                  <li>• Pernah coba iklan sendiri tapi bingung setting kata kunci, saldo cepat habis tanpa chat masuk.</li>
                  <li>• Belum punya website resmi sehingga calon pembeli ragu untuk transaksi bernilai besar.</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-teal-ink/30 bg-white p-6 shadow-card sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-ink/10 px-3 py-1 text-xs font-semibold text-teal-ink">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Sesudah Website & Google Ads Jalan
                </span>
                <ul className="mt-5 space-y-3.5 text-sm text-av-ink">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink" />
                    <span>Usaha muncul di pencarian Google tepat saat pembeli sedang butuh.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink" />
                    <span>Calon pembeli masuk ke website yang rapi, terpercaya, dan langsung klik WA.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink" />
                    <span>Budget iklan terjaga berkat filter negative keywords dan target lokasi akurat.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink" />
                    <span>Anda tahu persis berapa klik iklan yang berubah menjadi chat WhatsApp.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Alur Kerja Terima Beres */}
        <section id="alur" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-ink">
                Alur Kerja Simpel
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-av-ink sm:text-4xl">
                Dari Google Meet 1-on-1 Sampai Iklan Tayang
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-av-border-soft bg-white p-6 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-teal-ink">{item.step}</span>
                    <span className="rounded-full bg-[#F1F5F6] px-2.5 py-1 text-xs font-semibold text-av-secondary">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-av-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-av-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mini Form Daftar & Jadwalkan Google Meet (Konsep 3) */}
        <section id="daftar" className="border-t border-av-border-soft bg-[#131A22] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C4CD]">
                  Slot Terbatas Bulan Ini
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
                  Siap Bedah Bisnis Anda via Google Meet 1-on-1?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-av-dark-body">
                  Isi data singkat di samping, lalu Anda akan langsung terhubung ke WhatsApp kami
                  untuk memilih jadwal Google Meet yang paling pas.
                </p>
                <div className="mt-6 space-y-2 text-xs text-av-dark-muted">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#93C4CD]" />
                    <span>Konsultasi awal gratis & tanpa paksaan</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#93C4CD]" />
                    <span>Bisa tanya estimasi budget iklan harian usaha Anda</span>
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleMiniFormSubmit}
                className="rounded-3xl border border-av-dark-border bg-white p-6 text-av-ink shadow-xl sm:p-7 lg:col-span-3"
              >
                <h3 className="text-lg font-bold text-av-ink">
                  Formulir Pendaftaran Program Bantu UMKM
                </h3>
                <p className="mt-1 text-xs text-av-muted">
                  Pesan akan otomatis terisi saat membuka WhatsApp.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="umkm-owner"
                      className="mb-1.5 block text-xs font-semibold text-av-secondary"
                    >
                      Nama Anda / Nama Usaha
                    </label>
                    <input
                      id="umkm-owner"
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Contoh: Budi — Katering Berkah Jaya"
                      className="w-full rounded-xl border border-av-border bg-[#FAF9F6] px-4 py-2.5 text-sm text-av-ink outline-none transition focus:border-teal-ink focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="umkm-business"
                      className="mb-1.5 block text-xs font-semibold text-av-secondary"
                    >
                      Bidang Usaha & Kota Target
                    </label>
                    <input
                      id="umkm-business"
                      type="text"
                      required
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      placeholder="Contoh: Jasa Servis AC di Bekasi"
                      className="w-full rounded-xl border border-av-border bg-[#FAF9F6] px-4 py-2.5 text-sm text-av-ink outline-none transition focus:border-teal-ink focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="umkm-package"
                      className="mb-1.5 block text-xs font-semibold text-av-secondary"
                    >
                      Pilihan Paket
                    </label>
                    <select
                      id="umkm-package"
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value as UmkmPackage["id"])}
                      className="w-full rounded-xl border border-av-border bg-[#FAF9F6] px-4 py-2.5 text-sm font-medium text-av-ink outline-none transition focus:border-teal-ink focus:bg-white"
                    >
                      <option value="bundle">
                        Paket Hemat (Paket Google Ads + Paket Website UMKM) — Rp 3jt
                      </option>
                      <option value="google-ads">Paket Google Ads Saja — Rp 2,5jt / bulan</option>
                      <option value="website">Paket Website UMKM Saja — Rp 2,5jt</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-ink px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#234950]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim & Jadwalkan Google Meet via WA</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-ink">
                Pertanyaan Umum
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-av-ink">
                Yang Sering Ditanyakan Pemilik UMKM
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {UMKM_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-av-border-soft bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-av-ink sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-av-muted transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-av-border-soft px-5 py-4 text-sm leading-relaxed text-av-secondary">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Clean LP Footer */}
      <footer className="border-t border-av-border-soft bg-white pb-24 pt-8 text-center text-xs text-av-muted md:py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} AppVibe Studio — Program Bantu UMKM.
          </p>
          <div className="flex items-center gap-4">
            <Link to={routes.home(lang)} className="hover:text-av-ink">
              Beranda Utama
            </Link>
            <Link to={routes.portfolio(lang)} className="hover:text-av-ink">
              Portfolio
            </Link>
            <Link to={routes.contact(lang)} className="hover:text-av-ink">
              Kontak
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-av-border bg-white/95 p-3 backdrop-blur md:hidden">
        <a
          href="#daftar"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-ink px-5 py-3 text-sm font-semibold text-white shadow-md"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Daftar Program / Google Meet 1-on-1</span>
        </a>
      </div>
    </div>
  );
}

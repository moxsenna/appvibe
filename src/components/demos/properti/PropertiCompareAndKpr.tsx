import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Scale,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  listings,
  listingStatusLabels,
  listingTypeLabels,
} from "@/data/demos/properti/listings";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

function formatIdr(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function calcMonthly(principal: number, ratePct: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  const r = ratePct / 100 / 12;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}

export function PropertiCompareView({
  compareIds,
  onToggleCompare,
  onGoToKpr,
  onGoToSurvey,
}: {
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onGoToKpr: (listingId: string) => void;
  onGoToSurvey: () => void;
}) {
  const { lang } = useLang();
  const activeIds =
    compareIds.length > 0
      ? compareIds
      : ["arunika-residence", "ruko-nusa-avenue", "villa-sagara"];
  const compared = listings.filter((l) => activeIds.includes(l.id));

  const t =
    lang === "id"
      ? {
          title: "Perbandingan spesifikasi, estimasi cicilan & legalitas berdampingan",
          subtitle:
            "Pilih hingga 3 properti di bawah untuk menambah atau menukar daftar perbandingan Anda.",
          specHeader: "Parameter",
          price: "Kisaran Harga",
          estInstallment: "Estimasi Cicilan (DP 20%, 15 thn)",
          location: "Lokasi",
          land: "Luas Tanah",
          building: "Luas Bangunan",
          rooms: "Kamar Tidur / Mandi",
          legal: "Legalitas Dokumen",
          highlights: "Keunggulan Utama",
          kprCta: "Hitung KPR",
          surveyCta: "Jadwal Survei",
        }
      : {
          title: "Side-by-side comparison of specs, installments & legal status",
          subtitle:
            "Select up to 3 listings below to add or swap properties in your comparison table.",
          specHeader: "Specification",
          price: "Price Range",
          estInstallment: "Est. Installment (20% DP, 15y)",
          location: "Location",
          land: "Land Area",
          building: "Building Area",
          rooms: "Bedrooms / Baths",
          legal: "Legal Title",
          highlights: "Key Highlights",
          kprCta: "Simulate KPR",
          surveyCta: "Book Visit",
        };

  return (
    <section className="bg-[#F5F2EC] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {listings.map((item) => {
            const selected = activeIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleCompare(item.id)}
                aria-pressed={selected}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-1.5 border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  selected
                    ? "border-[#1C1917] bg-[#1C1917] text-white"
                    : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12] hover:text-[#7C2D12]",
                )}
              >
                {item.title[lang]}
                {selected && <X className="h-3.5 w-3.5 opacity-80" aria-hidden />}
              </button>
            );
          })}
        </div>

        <div className="mt-8 overflow-x-auto border border-[#E5E0D5] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E0D5] bg-[#FAF8F4]">
                <th className="w-48 p-5 text-xs font-semibold text-[#57534E]">
                  {t.specHeader}
                </th>
                {compared.map((item) => (
                  <th key={item.id} className="border-l border-[#E5E0D5] p-5 align-top">
                    <div className="aspect-[16/10] overflow-hidden bg-[#1C1917]">
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="border border-[#E5E0D5] bg-[#F5F2EC] px-2 py-0.5 text-[11px] font-semibold text-[#1C1917]">
                        {listingTypeLabels[item.typeKey][lang]}
                      </span>
                      <span className="border border-[#E9D5CE] bg-[#FDF4F1] px-2 py-0.5 text-[11px] font-semibold text-[#7C2D12]">
                        {listingStatusLabels[item.statusKey][lang]}
                      </span>
                    </div>
                    <p
                      style={serifHeadingStyle}
                      className="mt-2.5 text-2xl font-normal leading-tight text-[#1C1917]"
                    >
                      {item.title[lang]}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D5]">
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.price}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 font-bold tabular-nums text-[#1C1917]"
                  >
                    {item.priceRange[lang]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">
                  {t.estInstallment}
                </td>
                {compared.map((item) => {
                  const loan = item.estimatedPriceIdr * 0.8;
                  const monthly = calcMonthly(loan, 6.75, 15);
                  return (
                    <td
                      key={item.id}
                      className="border-l border-[#E5E0D5] p-4 font-semibold tabular-nums text-[#7C2D12]"
                    >
                      {formatIdr(monthly, lang)} / {lang === "id" ? "bln" : "mo"}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.location}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 text-[#1C1917]"
                  >
                    {item.location[lang]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.land}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 tabular-nums text-[#1C1917]"
                  >
                    {item.landSize[lang]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.building}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 tabular-nums text-[#1C1917]"
                  >
                    {item.buildingSize[lang]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.rooms}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 tabular-nums text-[#1C1917]"
                  >
                    {item.bedrooms[lang]} / {item.bathrooms[lang]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.legal}</td>
                {compared.map((item) => (
                  <td
                    key={item.id}
                    className="border-l border-[#E5E0D5] p-4 text-[#1C1917]"
                  >
                    {item.typeKey === "renovasi" || item.typeKey === "interior"
                      ? lang === "id"
                        ? "Kontrak Kerja & Garansi 6 Bln"
                        : "Work Contract & 6-Mo Warranty"
                      : "SHM / PBG Lengkap"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#57534E]">{t.highlights}</td>
                {compared.map((item) => (
                  <td key={item.id} className="border-l border-[#E5E0D5] p-4">
                    <ul className="space-y-1.5 text-xs text-[#44403C]">
                      {item.highlights[lang].map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#854D0E]"
                            aria-hidden
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr className="bg-[#FAF8F4]">
                <td className="p-4" />
                {compared.map((item) => (
                  <td key={item.id} className="border-l border-[#E5E0D5] p-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onGoToKpr(item.id)}
                        className="inline-flex min-h-[38px] items-center justify-center bg-[#7C2D12] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1C1917]"
                      >
                        {t.kprCta}
                      </button>
                      <button
                        type="button"
                        onClick={onGoToSurvey}
                        className="inline-flex min-h-[38px] items-center justify-center border border-[#1C1917] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EC]"
                      >
                        {t.surveyCta}
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

export function PropertiKprView({
  initialListingId,
  onScheduleSurvey,
}: {
  initialListingId?: string;
  onScheduleSurvey: () => void;
}) {
  const { lang } = useLang();
  const [selectedId, setSelectedId] = useState(
    initialListingId ?? listings[0].id,
  );
  const selectedListing =
    listings.find((l) => l.id === selectedId) ?? listings[0];

  const [propertyPrice, setPropertyPrice] = useState<number>(
    selectedListing.estimatedPriceIdr,
  );
  const [dpPercent, setDpPercent] = useState(20);
  const [tenorYears, setTenorYears] = useState(15);
  const [rate, setRate] = useState(6.75);

  useEffect(() => {
    if (!initialListingId) return;
    const found = listings.find((l) => l.id === initialListingId);
    if (found) {
      setSelectedId(found.id);
      setPropertyPrice(found.estimatedPriceIdr);
    }
  }, [initialListingId]);

  const handleSelectUnit = (id: string) => {
    setSelectedId(id);
    const found = listings.find((l) => l.id === id);
    if (found) setPropertyPrice(found.estimatedPriceIdr);
  };

  const calc = useMemo(() => {
    const dpAmount = (propertyPrice * dpPercent) / 100;
    const loanPrincipal = Math.max(0, propertyPrice - dpAmount);
    const monthly = calcMonthly(loanPrincipal, rate, tenorYears);
    const estClosingCost = propertyPrice * 0.05; // ~5% BPHTB + notaris + provisi
    const totalCashNeeded = dpAmount + estClosingCost;
    const minIncome = monthly * 3;
    return {
      dpAmount,
      loanPrincipal,
      monthly,
      estClosingCost,
      totalCashNeeded,
      minIncome,
    };
  }, [propertyPrice, dpPercent, tenorYears, rate]);

  const t =
    lang === "id"
      ? {
          title: "Hitung proyeksi cicilan bulanan, uang muka & kesiapan dana awal",
          subtitle:
            "Pilih salah satu unit GrahaNusa atau sesuaikan harga properti secara manual untuk melihat simulasi anuitas.",
          unitLabel: "Pilih Unit Acuan",
          priceLabel: "Harga Properti (IDR)",
          dpLabel: "Uang Muka (DP)",
          tenorLabel: "Tenor Pinjaman",
          rateLabel: "Suku Bunga Efektif / Tahun",
          monthlyLabel: "Estimasi Cicilan per Bulan",
          loanLabel: "Plafon Pinjaman Bank",
          dpCashLabel: "Nominal Uang Muka",
          feesLabel: "Est. Biaya Akad, BPHTB & Notaris (~5%)",
          totalCashLabel: "Total Dana Awal Disiapkan",
          incomeLabel: "Rekomendasi Penghasilan Minimal (3× cicilan)",
          cta: "Ajukan Konsultasi KPR & Survei",
          note: "Perhitungan bersifat simulasi indikatif dengan metode anuitas. Suku bunga final mengikuti persetujuan bank rekanan (BCA, Mandiri, BNI, BSI).",
        }
      : {
          title: "Estimate monthly installments, down payment & upfront closing funds",
          subtitle:
            "Pick a GrahaNusa listing or adjust property price manually to compute an indicative annuity schedule.",
          unitLabel: "Reference Property",
          priceLabel: "Property Price (IDR)",
          dpLabel: "Down Payment (DP)",
          tenorLabel: "Loan Tenor",
          rateLabel: "Effective Annual Rate",
          monthlyLabel: "Estimated Monthly Installment",
          loanLabel: "Bank Loan Principal",
          dpCashLabel: "Down Payment Amount",
          feesLabel: "Est. Notary, Tax & Bank Fees (~5%)",
          totalCashLabel: "Total Upfront Funds Needed",
          incomeLabel: "Recommended Min. Monthly Income (3×)",
          cta: "Consult Mortgage & Book Visit",
          note: "Indicative annuity simulation. Final interest rates and approval depend on partner banks (BCA, Mandiri, BNI, BSI).",
        };

  return (
    <section className="border-t border-[#E5E0D5] bg-[#F5F2EC] py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 border border-[#E5E0D5] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <label
                htmlFor="kpr-unit-select"
                className="mb-2 block text-xs font-semibold text-[#57534E]"
              >
                {t.unitLabel}
              </label>
              <select
                id="kpr-unit-select"
                value={selectedId}
                onChange={(e) => handleSelectUnit(e.target.value)}
                className="w-full border border-[#E5E0D5] bg-[#FAF8F4] px-3.5 py-3 text-sm font-medium text-[#1C1917] focus:border-[#7C2D12] focus:bg-white focus:outline-none"
              >
                {listings.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title[lang]} — {l.priceRange[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-[#1C1917]">{t.priceLabel}</span>
                <span className="text-base font-bold tabular-nums text-[#7C2D12]">
                  {formatIdr(propertyPrice, lang)}
                </span>
              </div>
              <input
                type="range"
                min={100_000_000}
                max={5_000_000_000}
                step={25_000_000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                aria-label={t.priceLabel}
                className="mt-3 w-full accent-[#7C2D12]"
              />
            </div>

            <div className="grid gap-5 border-t border-[#E5E0D5] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-[#1C1917]">
                  {t.dpLabel}: <span className="tabular-nums">{dpPercent}%</span>
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {[10, 20, 30].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setDpPercent(v)}
                      aria-pressed={dpPercent === v}
                      className={cn(
                        "min-h-[38px] border py-2 text-xs font-semibold tabular-nums transition-colors",
                        dpPercent === v
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C1917]">
                  {t.tenorLabel}:{" "}
                  <span className="tabular-nums">
                    {tenorYears} {lang === "id" ? "thn" : "yrs"}
                  </span>
                </p>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[5, 10, 15, 20].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setTenorYears(v)}
                      aria-pressed={tenorYears === v}
                      className={cn(
                        "min-h-[38px] border py-2 text-xs font-semibold tabular-nums transition-colors",
                        tenorYears === v
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C1917]">
                  {t.rateLabel}: <span className="tabular-nums">{rate}%</span>
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {[5.75, 6.75, 8.25].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setRate(v)}
                      aria-pressed={rate === v}
                      className={cn(
                        "min-h-[38px] border py-2 text-xs font-semibold tabular-nums transition-colors",
                        rate === v
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="border-t border-[#E5E0D5] pt-4 text-xs leading-relaxed text-[#57534E]">
              {t.note}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-[#1C1917] p-6 text-[#F5F2EC] sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#D6D3CD]">
                {t.monthlyLabel}
              </p>
              <p
                style={serifHeadingStyle}
                className="mt-2 text-4xl font-normal tabular-nums leading-none text-white sm:text-[2.75rem]"
              >
                {formatIdr(calc.monthly, lang)}
                <span className="ml-1.5 font-sans text-sm font-normal text-[#D6D3CD]">
                  {lang === "id" ? "/ bulan" : "/ month"}
                </span>
              </p>

              <dl className="mt-7 space-y-3.5 border-t border-[#44403C] pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#D6D3CD]">{t.loanLabel}</dt>
                  <dd className="font-semibold tabular-nums text-white">
                    {formatIdr(calc.loanPrincipal, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#D6D3CD]">{t.dpCashLabel}</dt>
                  <dd className="font-semibold tabular-nums text-white">
                    {formatIdr(calc.dpAmount, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#D6D3CD]">{t.feesLabel}</dt>
                  <dd className="font-semibold tabular-nums text-white">
                    {formatIdr(calc.estClosingCost, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#44403C] pt-3.5 text-base">
                  <dt className="font-semibold text-white">{t.totalCashLabel}</dt>
                  <dd className="font-bold tabular-nums text-[#F5F2EC]">
                    {formatIdr(calc.totalCashNeeded, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-1 text-xs text-[#D6D3CD]">
                  <dt>{t.incomeLabel}</dt>
                  <dd className="font-semibold tabular-nums text-[#F5F2EC]">
                    {formatIdr(calc.minIncome, lang)}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={onScheduleSurvey}
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#7C2D12] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#854D0E]"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

const legalIcons = [FileCheck2, ShieldCheck, Scale, Landmark] as const;

export function PropertiLegalitySection() {
  const { lang } = useLang();
  const docs =
    lang === "id"
      ? [
          {
            title: "Sertifikat SHM / SHGB Pecah per Kavling",
            desc: "Seluruh unit cluster dan ruko komersial telah memiliki sertifikat induk terverifikasi BPN dan siap balik nama saat akad.",
          },
          {
            title: "PBG (Persetujuan Bangunan Gedung) & Siteplan Resmi",
            desc: "Izin mendirikan bangunan dan tata ruang cluster lengkap, mempermudah proses appraisal bank rekanan.",
          },
          {
            title: "Notaris & PPAT Rekanan Independen",
            desc: "Pengecekan sertifikat bersih (checking BPN) sebelum tanda jadi dan PPJB/AJB transparan.",
          },
          {
            title: "Dukungan KPR Bank Rekanan (BCA, Mandiri, BNI, BSI)",
            desc: "Tim GrahaNusa mendampingi pengumpulan berkas SLIK/payroll hingga SP3K terbit.",
          },
        ]
      : [
          {
            title: "Verified SHM / SHGB Split Titles",
            desc: "All residential cluster and shophouse units hold verified BPN land titles ready for transfer at closing.",
          },
          {
            title: "Approved Building Permits (PBG / IMB)",
            desc: "Full architectural permits and approved site plans simplify partner bank appraisal.",
          },
          {
            title: "Independent Notary & PPAT Verification",
            desc: "Clean-title BPN verification before booking fee and transparent PPJB/AJB deed execution.",
          },
          {
            title: "Partner Bank Mortgage Desk (BCA, Mandiri, BNI, BSI)",
            desc: "Dedicated mortgage coordination from document submission to bank approval letter (SP3K).",
          },
        ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl lg:text-[2.75rem]"
          >
            {lang === "id"
              ? "Checklist dokumen legal yang bisa diperiksa sebelum tanda jadi"
              : "Legal documents you can inspect before placing a booking fee"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {lang === "id"
              ? "Setiap unit melewati verifikasi sertifikat, izin bangunan, dan kelayakan akad sebelum ditampilkan."
              : "Every unit passes title verification, building permit review, and closing readiness checks before listing."}
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-[#E5E0D5] border-y border-[#E5E0D5] md:grid-cols-2 md:divide-x md:divide-y-0">
          {docs.map((doc, idx) => {
            const Icon = legalIcons[idx % legalIcons.length];
            const bottomRow = idx >= 2;
            return (
              <div
                key={doc.title}
                className={cn(
                  "flex items-start gap-4 p-6 sm:p-7",
                  bottomRow && "md:border-t md:border-[#E5E0D5]",
                  idx % 2 === 0 && "md:border-l-0",
                )}
              >
                <Icon
                  className="mt-1 h-5 w-5 shrink-0 text-[#854D0E]"
                  strokeWidth={1.6}
                  aria-hidden
                />
                <div>
                  <h3
                    style={serifHeadingStyle}
                    className="text-2xl font-normal leading-snug text-[#1C1917]"
                  >
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {doc.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

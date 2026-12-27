import { useEffect, useMemo, useState } from "react";
import {
  X,
  MapPin,
  Maximize2,
  Home,
  BedDouble,
  Bath,
  MessageCircle,
  Calculator,
  Info,
} from "lucide-react";
import type { Listing } from "@/data/demos/properti/listings";
import {
  listingStatusLabels,
  listingTypeLabels,
} from "@/data/demos/properti/listings";
import { brand } from "@/data/demos/properti/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { whatsappPrefill } from "@/data/demos/properti/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

type PropertiListingDetailModalProps = {
  listing: Listing | null;
  onClose: () => void;
  onScheduleVisit?: (listingId: string) => void;
};

const modalCopy: Record<
  Lang,
  {
    closeAria: string;
    priceLabel: string;
    priceNote: string;
    land: string;
    building: string;
    bedrooms: string;
    bathrooms: string;
    highlight: string;
    facilities: string;
    gallery: string;
    galleryNote: string;
    photoLabel: (n: number) => string;
    kprTitle: string;
    kprPriceBase: string;
    kprDp: string;
    kprTenor: string;
    kprRate: string;
    kprLoan: string;
    kprMonthly: string;
    kprPerMonth: string;
    kprYears: (y: number) => string;
    kprDisclaimer: string;
    askUnit: string;
    defaultNeed: string;
    defaultVisit: string;
  }
> = {
  id: {
    closeAria: "Tutup detail listing",
    priceLabel: "Kisaran harga",
    priceNote: "*Dapat berubah saat survei",
    land: "Luas tanah",
    building: "Luas bangunan",
    bedrooms: "Kamar tidur",
    bathrooms: "Kamar mandi",
    highlight: "Keunggulan Unit",
    facilities: "Fasilitas Sekitar",
    gallery: "Galeri Unit & Referensi Visual",
    galleryNote:
      "Klik foto untuk melihat detail. Foto kondisi unit terbaru tersedia saat survei lokasi bersama tim GrahaNusa.",
    photoLabel: (n) => `Foto unit ${n}`,
    kprTitle: "Simulasi KPR / Cicilan",
    kprPriceBase: "Harga acuan",
    kprDp: "Uang muka (DP)",
    kprTenor: "Tenor",
    kprRate: "Estimasi bunga / tahun",
    kprLoan: "Plafon pinjaman",
    kprMonthly: "Estimasi cicilan",
    kprPerMonth: "/ bulan",
    kprYears: (y) => `${y} thn`,
    kprDisclaimer:
      "Perhitungan indikatif dengan metode anuitas. Angka final mengikuti persetujuan bank rekanan.",
    askUnit: "Tanya Unit Ini via WhatsApp",
    defaultNeed: "Hunian pribadi / keluarga",
    defaultVisit: "Belum pasti, diskusi dulu",
  },
  en: {
    closeAria: "Close listing details",
    priceLabel: "Price range",
    priceNote: "*May change after a site visit",
    land: "Land area",
    building: "Building area",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    highlight: "Unit Highlights",
    facilities: "Nearby Amenities",
    gallery: "Unit & Visual Gallery",
    galleryNote:
      "Select a photo to preview. Latest unit photos are available during a site visit with the GrahaNusa team.",
    photoLabel: (n) => `Unit photo ${n}`,
    kprTitle: "Mortgage / Installment Estimator",
    kprPriceBase: "Reference price",
    kprDp: "Down payment (DP)",
    kprTenor: "Tenor",
    kprRate: "Est. annual rate",
    kprLoan: "Loan principal",
    kprMonthly: "Estimated installment",
    kprPerMonth: "/ month",
    kprYears: (y) => `${y} yrs`,
    kprDisclaimer:
      "Indicative annuity calculation. Final terms depend on partner bank approval.",
    askUnit: "Ask About This Unit on WhatsApp",
    defaultNeed: "Personal / family home",
    defaultVisit: "Not sure yet — discuss first",
  },
};

const dash = "—";
const DP_OPTIONS = [10, 20, 30, 40] as const;
const TENOR_OPTIONS = [5, 10, 15, 20] as const;
const RATE_OPTIONS = [6.5, 7.5, 8.5] as const;

const NEED_PLACEHOLDER: Record<Lang, RegExp> = {
  id: /\[pilih: Hunian \/ Investasi \/ Komersial \/ Renovasi \/ Interior \/ Konsultasi\]/,
  en: /\[(?:pilih: Hunian \/ Investasi \/ Komersial \/ Renovasi \/ Interior \/ Konsultasi|choose: [^[\]]+)\]/,
};
const VISIT_PLACEHOLDER: Record<Lang, RegExp> = {
  id: /\[pilih: Minggu ini \/ Minggu depan \/ 2 minggu \/ Belum pasti\]/,
  en: /\[(?:pilih: Minggu ini \/ Minggu depan \/ 2 minggu \/ Belum pasti|choose: [^[\]]+)\]/,
};

function formatIdr(amount: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function calcMonthlyInstallment(
  principal: number,
  annualRatePct: number,
  years: number,
): number {
  if (principal <= 0 || years <= 0) return 0;
  const months = years * 12;
  const monthlyRate = annualRatePct / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function PropertiListingDetailModal({
  listing,
  onClose,
  onScheduleVisit,
}: PropertiListingDetailModalProps) {
  const { lang } = useLang();
  const copy = modalCopy[lang];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [dpPercent, setDpPercent] = useState<number>(20);
  const [tenorYears, setTenorYears] = useState<number>(15);
  const [annualRate, setAnnualRate] = useState<number>(6.5);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [listing?.id]);

  useEffect(() => {
    if (!listing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [listing, onClose]);

  const photos = useMemo(() => {
    if (!listing) return [];
    return listing.gallery.length > 0 ? listing.gallery : [listing.image];
  }, [listing]);

  if (!listing) return null;

  const activePhoto = photos[activePhotoIndex] ?? listing.image;
  const dpAmount = (listing.estimatedPriceIdr * dpPercent) / 100;
  const loanPrincipal = Math.max(0, listing.estimatedPriceIdr - dpAmount);
  const monthlyPayment = calcMonthlyInstallment(
    loanPrincipal,
    annualRate,
    tenorYears,
  );

  const waMessage = whatsappPrefill[lang]
    .replace(/\[(nama|name)\]/, lang === "id" ? "(nama)" : "(name)")
    .replace(/\[(pilih listing|choose listing)\]/, listing.title[lang])
    .replace(NEED_PLACEHOLDER[lang], copy.defaultNeed)
    .replace(VISIT_PLACEHOLDER[lang], copy.defaultVisit)
    .replace(
      /^(Pesan tambahan|Additional notes): \[(opsional|optional)\]\n?/m,
      "",
    );

  const wa = buildWhatsAppUrl(waMessage);

  const statusTone = {
    tersedia: "border-[#D6D3CD] bg-[#F5F2EC] text-[#1C1917]",
    "pre-order": "border-[#E7D8C5] bg-[#FDF8F2] text-[#854D0E]",
    "slot-terbatas": "border-[#E9D5CE] bg-[#FDF4F1] text-[#7C2D12]",
  }[listing.statusKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="properti-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#1C1917]/75"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#E5E0D5] bg-white shadow-2xl">
        <div className="relative h-60 overflow-hidden bg-[#1C1917] sm:h-80">
          <img
            src={activePhoto}
            alt={`${listing.title[lang]} — ${copy.photoLabel(activePhotoIndex + 1)}`}
            className="h-full w-full object-cover transition-opacity duration-300"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/25 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 sm:left-6 sm:right-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#1C1917]/90 px-2.5 py-1 text-xs font-semibold text-[#F5F2EC]">
                {listingTypeLabels[listing.typeKey][lang]}
              </span>
              <span className={cn("border px-2.5 py-0.5 text-xs font-semibold", statusTone)}>
                {listingStatusLabels[listing.statusKey][lang]}
              </span>
            </div>
            <span className="bg-[#1C1917]/80 px-2.5 py-1 text-xs font-medium tabular-nums text-[#F5F2EC]">
              {activePhotoIndex + 1} / {photos.length}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeAria}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-[#E5E0D5] bg-white text-[#1C1917] shadow-md transition-colors hover:bg-[#F5F2EC]"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="p-6 sm:p-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
            <MapPin className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
            {listing.location[lang]}
          </p>
          <h3
            id="properti-modal-title"
            style={serifHeadingStyle}
            className="mt-1.5 text-3xl font-normal leading-tight text-[#1C1917] sm:text-4xl"
          >
            {listing.title[lang]}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C] sm:text-base">
            {listing.description[lang]}
          </p>

          <div className="mt-6 grid gap-5 border border-[#E5E0D5] bg-[#FAF8F4] p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#57534E]">
                {copy.priceLabel}
              </p>
              <p
                style={serifHeadingStyle}
                className="mt-1 text-3xl font-normal tabular-nums leading-none text-[#1C1917]"
              >
                {listing.priceRange[lang]}
              </p>
              <p className="mt-1.5 text-xs text-[#57534E]">{copy.priceNote}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs tabular-nums">
              {listing.landSize[lang] !== dash && (
                <Spec icon={Maximize2} label={copy.land} value={listing.landSize[lang]} />
              )}
              {listing.buildingSize[lang] !== dash && (
                <Spec icon={Home} label={copy.building} value={listing.buildingSize[lang]} />
              )}
              {listing.bedrooms[lang] !== dash && (
                <Spec icon={BedDouble} label={copy.bedrooms} value={listing.bedrooms[lang]} />
              )}
              {listing.bathrooms[lang] !== dash && (
                <Spec icon={Bath} label={copy.bathrooms} value={listing.bathrooms[lang]} />
              )}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="border-b border-[#E5E0D5] pb-2 text-sm font-semibold text-[#1C1917]">
              {copy.highlight}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {listing.highlights[lang].map((h) => (
                <span
                  key={h}
                  className="border border-[#E5E0D5] bg-[#F5F2EC] px-3 py-1 text-xs font-medium text-[#1C1917]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          {listing.facilities[lang].length > 0 && (
            <div className="mt-6">
              <h4 className="border-b border-[#E5E0D5] pb-2 text-sm font-semibold text-[#1C1917]">
                {copy.facilities}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#44403C]">
                {listing.facilities[lang].map((f) => (
                  <li key={f} className="inline-flex items-center gap-2">
                    <Info className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 border border-[#E5E0D5] bg-[#FAF8F4] p-4 sm:p-5">
            <h4 className="text-sm font-semibold text-[#1C1917]">
              {copy.gallery}
            </h4>
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {photos.map((photoSrc, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={`${listing.id}-photo-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-pressed={isSelected}
                    aria-label={copy.photoLabel(idx + 1)}
                    className={cn(
                      "group relative aspect-[4/3] overflow-hidden border-2 bg-[#E5E0D5] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C2D12]",
                      isSelected
                        ? "border-[#7C2D12]"
                        : "border-transparent opacity-75 hover:opacity-100",
                    )}
                  >
                    <img
                      src={photoSrc}
                      alt={`${listing.title[lang]} — ${copy.photoLabel(idx + 1)}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-[#57534E]">{copy.galleryNote}</p>
          </div>

          <div className="mt-6 border border-[#E5E0D5] bg-[#F5F2EC] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                <Calculator className="h-4 w-4 text-[#7C2D12]" aria-hidden />
                {copy.kprTitle}
              </h4>
              <span className="text-xs font-medium text-[#57534E]">
                {copy.kprPriceBase}:{" "}
                <strong className="tabular-nums text-[#1C1917]">
                  {formatIdr(listing.estimatedPriceIdr, lang)}
                </strong>
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-[#1C1917]">{copy.kprDp}</p>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {DP_OPTIONS.map((dp) => (
                    <button
                      key={dp}
                      type="button"
                      onClick={() => setDpPercent(dp)}
                      aria-pressed={dpPercent === dp}
                      className={cn(
                        "min-h-[36px] border text-xs font-semibold tabular-nums transition-colors",
                        dpPercent === dp
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {dp}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C1917]">{copy.kprTenor}</p>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {TENOR_OPTIONS.map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setTenorYears(yr)}
                      aria-pressed={tenorYears === yr}
                      className={cn(
                        "min-h-[36px] border text-xs font-semibold tabular-nums transition-colors",
                        tenorYears === yr
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {copy.kprYears(yr)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C1917]">{copy.kprRate}</p>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {RATE_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setAnnualRate(rate)}
                      aria-pressed={annualRate === rate}
                      className={cn(
                        "min-h-[36px] border text-xs font-semibold tabular-nums transition-colors",
                        annualRate === rate
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-[#E5E0D5] bg-white text-[#1C1917] hover:border-[#7C2D12]",
                      )}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-3 border border-[#E5E0D5] bg-white p-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#57534E]">
                  {copy.kprDp} ({dpPercent}%)
                </p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-[#1C1917]">
                  {formatIdr(dpAmount, lang)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E]">{copy.kprLoan}</p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-[#1C1917]">
                  {formatIdr(loanPrincipal, lang)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#7C2D12]">{copy.kprMonthly}</p>
                <p className="mt-1 text-base font-bold tabular-nums text-[#7C2D12]">
                  {formatIdr(monthlyPayment, lang)}{" "}
                  <span className="text-xs font-normal text-[#57534E]">
                    {copy.kprPerMonth}
                  </span>
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-[#57534E]">{copy.kprDisclaimer}</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("cta_whatsapp_click", {
                  location: "properti_listing_modal",
                  listing: listing.id,
                })
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#7C2D12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1917]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {copy.askUnit}
            </a>
            {onScheduleVisit ? (
              <button
                type="button"
                onClick={() => {
                  const id = listing.id;
                  onClose();
                  onScheduleVisit(id);
                }}
                className="inline-flex min-h-[48px] items-center justify-center border border-[#1C1917] bg-white px-6 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EC]"
              >
                {brand.mainCta[lang]}
              </button>
            ) : (
              <a
                href="#survei"
                onClick={() => setTimeout(onClose, 100)}
                className="inline-flex min-h-[48px] items-center justify-center border border-[#1C1917] bg-white px-6 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F2EC]"
              >
                {brand.mainCta[lang]}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Maximize2;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2 text-[#1C1917]">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#854D0E]" aria-hidden />
      <span>
        <span className="block text-[11px] text-[#57534E]">{label}</span>
        <span className="font-semibold">{value}</span>
      </span>
    </div>
  );
}

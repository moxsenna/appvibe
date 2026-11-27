import { ArrowRight, Calculator, ChevronDown, MapPin, MessageCircle, Search } from "lucide-react";
import {
  listingTypeLabels,
  locationFilterKeys,
  locationFilterLabels,
  priceFilterKeys,
  priceFilterLabels,
  type ListingTypeKey,
  type LocationFilterKey,
  type PriceFilterKey,
} from "@/data/demos/properti/listings";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { cn } from "@/lib/cn";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

const heroCopy: Record<
  Lang,
  {
    title: string;
    specBar: string;
    askListing: string;
    kprBtn: string;
    waHeroMessage: string;
    photoAlt: string;
    finderType: string;
    finderLocation: string;
    finderPrice: string;
    allTypes: string;
    allLocations: string;
    allPrices: string;
    quickLabel: string;
    exploreUnits: (count: number) => string;
  }
> = {
  id: {
    title: "Hunian, ruko, dan karya arsitektur dengan spesifikasi transparan",
    specBar: "6 Listing Terkurasi · SHM · BSD, Jaksel & Bandung",
    askListing: "Tanya via WhatsApp",
    kprBtn: "Simulasi KPR",
    waHeroMessage:
      "Halo GrahaNusa Properti & Karya, saya ingin menanyakan detail listing yang tersedia dan jadwal survei lokasi.",
    photoAlt: "Fasad hunian modern Cluster Arunika Residence di Tangerang",
    finderType: "Tipe Properti",
    finderLocation: "Lokasi",
    finderPrice: "Rentang Harga",
    allTypes: "Semua Tipe",
    allLocations: "Semua Lokasi",
    allPrices: "Semua Harga",
    quickLabel: "Pilih cepat:",
    exploreUnits: (count) =>
      count > 0 ? `Lihat ${count} Unit Sesuai` : "Lihat Katalog (0)",
  },
  en: {
    title: "Residences, shophouses, and architectural builds with transparent specs",
    specBar: "6 Curated Listings · Freehold (SHM) · BSD, South Jakarta & Bandung",
    askListing: "Ask on WhatsApp",
    kprBtn: "Mortgage Simulator",
    waHeroMessage:
      "Hello GrahaNusa Properti & Karya, I would like to ask about available listings and site visit slots.",
    photoAlt: "Architectural facade of Arunika Residence Cluster in Tangerang",
    finderType: "Property Type",
    finderLocation: "Location",
    finderPrice: "Price Range",
    allTypes: "All Types",
    allLocations: "All Locations",
    allPrices: "Any Price",
    quickLabel: "Quick filter:",
    exploreUnits: (count) =>
      count > 0 ? `Explore ${count} Matching Unit${count === 1 ? "" : "s"}` : "View Catalog (0)",
  },
};

const QUICK_FINDER_TYPES: Array<"all" | ListingTypeKey> = [
  "all",
  "rumah",
  "ruko",
  "villa",
  "kavling",
  "renovasi",
  "interior",
];

type PropertiHeroProps = {
  typeFilter: "all" | ListingTypeKey;
  locationFilter: "all" | LocationFilterKey;
  priceFilter: "all" | PriceFilterKey;
  matchingCount: number;
  onTypeChange: (value: "all" | ListingTypeKey) => void;
  onLocationChange: (value: "all" | LocationFilterKey) => void;
  onPriceChange: (value: "all" | PriceFilterKey) => void;
  onJumpToCatalog: () => void;
  onNavigate?: (view: string) => void;
};

export function PropertiHero({
  typeFilter,
  locationFilter,
  priceFilter,
  matchingCount,
  onTypeChange,
  onLocationChange,
  onPriceChange,
  onJumpToCatalog,
  onNavigate,
}: PropertiHeroProps) {
  const { lang } = useLang();
  const copy = heroCopy[lang];
  const whatsappUrl = buildWhatsAppUrl(copy.waHeroMessage);

  return (
    <section id="top" className="bg-[#F5F2EC] pb-10 sm:pb-14">
      <div className="relative min-h-[460px] w-full overflow-hidden bg-[#1C1917] sm:min-h-[540px] lg:min-h-[600px]">
        <img
          src="/images/demo/properti-arunika-residence.webp"
          alt={copy.photoAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/95 via-[#1C1917]/45 to-[#1C1917]/15"
          aria-hidden
        />

        <Container className="relative z-10 flex min-h-[460px] flex-col justify-end pb-14 pt-20 sm:min-h-[540px] sm:pb-20 lg:min-h-[600px] lg:pb-24">
          <div className="max-w-4xl">
            <h1
              style={serifHeadingStyle}
              className="text-[2.5rem] font-normal leading-[1.03] tracking-[-0.02em] text-white sm:text-5xl lg:text-[4rem]"
            >
              {copy.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4 text-sm text-[#F5F2EC]">
              <p className="inline-flex items-center gap-2 font-medium tracking-[-0.01em] text-[#F5F2EC]">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5F2EC]" aria-hidden />
                <span className="tabular-nums">{copy.specBar}</span>
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate("kpr")}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-white/50 pb-0.5 text-sm font-medium text-white transition-colors hover:border-white hover:text-[#F5F2EC]"
                  >
                    <Calculator className="h-4 w-4" aria-hidden />
                    {copy.kprBtn}
                  </button>
                )}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cta_whatsapp_click", {
                      location: "properti_hero_secondary",
                    })
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-white/50 pb-0.5 text-sm font-medium text-white transition-colors hover:border-white hover:text-[#F5F2EC]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {copy.askListing}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative z-20 -mt-8 sm:-mt-10">
        <div className="border border-[#E5E0D5] bg-white shadow-[0_20px_50px_-20px_rgba(28,25,23,0.16)]">
          <div className="grid divide-y divide-[#E5E0D5] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="px-5 py-4 lg:col-span-3">
              <label
                htmlFor="hero-finder-type"
                className="block text-xs font-semibold text-[#57534E]"
              >
                {copy.finderType}
              </label>
              <div className="relative mt-1.5">
                <select
                  id="hero-finder-type"
                  value={typeFilter}
                  onChange={(e) =>
                    onTypeChange(e.target.value as "all" | ListingTypeKey)
                  }
                  className="w-full appearance-none bg-transparent pr-7 text-[15px] font-semibold text-[#1C1917] focus:outline-none"
                >
                  <option value="all">{copy.allTypes}</option>
                  {QUICK_FINDER_TYPES.filter((k) => k !== "all").map((key) => (
                    <option key={key} value={key}>
                      {listingTypeLabels[key as ListingTypeKey][lang]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                  aria-hidden
                />
              </div>
            </div>

            <div className="px-5 py-4 lg:col-span-3">
              <label
                htmlFor="hero-finder-location"
                className="block text-xs font-semibold text-[#57534E]"
              >
                {copy.finderLocation}
              </label>
              <div className="relative mt-1.5">
                <select
                  id="hero-finder-location"
                  value={locationFilter}
                  onChange={(e) =>
                    onLocationChange(e.target.value as "all" | LocationFilterKey)
                  }
                  className="w-full appearance-none bg-transparent pr-7 text-[15px] font-semibold text-[#1C1917] focus:outline-none"
                >
                  <option value="all">{copy.allLocations}</option>
                  {locationFilterKeys.map((key) => (
                    <option key={key} value={key}>
                      {locationFilterLabels[key][lang]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                  aria-hidden
                />
              </div>
            </div>

            <div className="px-5 py-4 lg:col-span-3">
              <label
                htmlFor="hero-finder-price"
                className="block text-xs font-semibold text-[#57534E]"
              >
                {copy.finderPrice}
              </label>
              <div className="relative mt-1.5">
                <select
                  id="hero-finder-price"
                  value={priceFilter}
                  onChange={(e) =>
                    onPriceChange(e.target.value as "all" | PriceFilterKey)
                  }
                  className="w-full appearance-none bg-transparent pr-7 text-[15px] font-semibold text-[#1C1917] focus:outline-none"
                >
                  <option value="all">{copy.allPrices}</option>
                  {priceFilterKeys.map((key) => (
                    <option key={key} value={key}>
                      {priceFilterLabels[key][lang]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                  aria-hidden
                />
              </div>
            </div>

            <div className="flex items-stretch p-3 lg:col-span-3">
              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#7C2D12] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1C1917]"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden />
                <span className="tabular-nums">{copy.exploreUnits(matchingCount)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#E5E0D5] bg-[#FAF8F4] px-5 py-3">
            <span className="text-xs font-medium text-[#57534E]">
              {copy.quickLabel}
            </span>
            {QUICK_FINDER_TYPES.map((key) => {
              const active = typeFilter === key;
              const label =
                key === "all"
                  ? copy.allTypes
                  : key === "kavling"
                    ? lang === "id"
                      ? "Tanah"
                      : "Land"
                    : listingTypeLabels[key][lang];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onTypeChange(key);
                    onJumpToCatalog();
                  }}
                  aria-pressed={active}
                  className={cn(
                    "min-h-[30px] border px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-[#1C1917] bg-[#1C1917] text-white"
                      : "border-[#E5E0D5] bg-white text-[#44403C] hover:border-[#7C2D12] hover:text-[#7C2D12]",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

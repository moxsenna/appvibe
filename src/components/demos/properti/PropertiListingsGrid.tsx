import { useState } from "react";
import {
  Search,
  ArrowUpRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Home,
  GitCompare,
  Check,
  RotateCcw,
} from "lucide-react";
import {
  listings,
  typeFilterKeys,
  locationFilterKeys,
  priceFilterKeys,
  statusFilterKeys,
  listingTypeLabels,
  listingStatusLabels,
  locationFilterLabels,
  priceFilterLabels,
  listingMatchesLocationFilter,
  listingMatchesPriceFilter,
  type Listing,
  type ListingTypeKey,
  type ListingStatusKey,
  type LocationFilterKey,
  type PriceFilterKey,
} from "@/data/demos/properti/listings";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { PropertiListingDetailModal } from "@/components/demos/properti/PropertiListingDetailModal";
import { useLang } from "@/i18n/use-lang";
import type { Lang } from "@/i18n/types";
import { serifHeadingStyle } from "@/components/demos/properti/theme";

export type TypeFilter = "all" | ListingTypeKey;
export type StatusFilter = "all" | ListingStatusKey;
export type LocationFilter = "all" | LocationFilterKey;
export type PriceFilter = "all" | PriceFilterKey;

const statusTone: Record<ListingStatusKey, string> = {
  tersedia: "border-[#D6D3CD] bg-[#F5F2EC] text-[#1C1917]",
  "pre-order": "border-[#E7D8C5] bg-[#FDF8F2] text-[#854D0E]",
  "slot-terbatas": "border-[#E9D5CE] bg-[#FDF4F1] text-[#7C2D12]",
};

const sectionCopy: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    type: string;
    location: string;
    price: string;
    status: string;
    search: string;
    searchPlaceholder: string;
    searchAria: string;
    all: string;
    reset: string;
    found: (n: number) => string;
    emptyTitle: string;
    emptyBody: string;
    priceNote: string;
    detail: string;
    compareAdd: string;
    compareAdded: string;
    compareBar: (n: number) => string;
    compareOpen: string;
  }
> = {
  id: {
    title: "Daftar hunian, ruko, kavling & karya renovasi terkurasi",
    subtitle:
      "Saring berdasarkan tipe, lokasi, rentang harga, atau status ketersediaan. Tandai hingga 3 unit untuk dibandingkan berdampingan, atau buka detail untuk simulasi KPR.",
    type: "Tipe",
    location: "Lokasi",
    price: "Harga",
    status: "Status",
    search: "Cari unit",
    searchPlaceholder: "Cari judul, kota...",
    searchAria: "Cari listing",
    all: "Semua",
    reset: "Reset filter",
    found: (n) => `${n} properti ditampilkan`,
    emptyTitle: "Tidak ada properti pada kombinasi filter ini",
    emptyBody: "Coba ubah filter tipe, lokasi, harga, atau status untuk melihat listing tersedia.",
    priceNote: "*Kisaran harga resmi",
    detail: "Detail & KPR",
    compareAdd: "+ Bandingkan",
    compareAdded: "Dipilih",
    compareBar: (n) => `${n}/3 unit dipilih untuk dibandingkan`,
    compareOpen: "Buka Perbandingan",
  },
  en: {
    title: "Curated homes, shophouses, land plots & renovation works",
    subtitle:
      "Filter by type, location, price range, or availability status. Select up to 3 units to compare side by side, or open details for mortgage simulation.",
    type: "Type",
    location: "Location",
    price: "Price",
    status: "Status",
    search: "Search",
    searchPlaceholder: "Search title, city...",
    searchAria: "Search listings",
    all: "All",
    reset: "Reset filters",
    found: (n) => `${n} listing${n === 1 ? "" : "s"} shown`,
    emptyTitle: "No properties match this filter combination",
    emptyBody: "Adjust type, location, price, or status above to view available listings.",
    priceNote: "*Indicative range",
    detail: "Details & Mortgage",
    compareAdd: "+ Compare",
    compareAdded: "Selected",
    compareBar: (n) => `${n}/3 units selected for comparison`,
    compareOpen: "Open Comparison",
  },
};

const dash = "—";

type PropertiListingsGridProps = {
  typeFilter?: TypeFilter;
  locationFilter?: LocationFilter;
  priceFilter?: PriceFilter;
  statusFilter?: StatusFilter;
  searchQuery?: string;
  onTypeChange?: (value: TypeFilter) => void;
  onLocationChange?: (value: LocationFilter) => void;
  onPriceChange?: (value: PriceFilter) => void;
  onStatusChange?: (value: StatusFilter) => void;
  onSearchChange?: (value: string) => void;
  onResetFilters?: () => void;
  compareIds?: string[];
  onToggleCompare?: (id: string) => void;
  onOpenCompare?: () => void;
  onScheduleVisit?: (listingId: string) => void;
};

export function PropertiListingsGrid({
  typeFilter,
  locationFilter,
  priceFilter,
  statusFilter,
  searchQuery,
  onTypeChange,
  onLocationChange,
  onPriceChange,
  onStatusChange,
  onSearchChange,
  onResetFilters,
  compareIds = [],
  onToggleCompare,
  onOpenCompare,
  onScheduleVisit,
}: PropertiListingsGridProps) {
  const { lang } = useLang();
  const copy = sectionCopy[lang];

  const [localType, setLocalType] = useState<TypeFilter>("all");
  const [localStatus, setLocalStatus] = useState<StatusFilter>("all");
  const [localLocation, setLocalLocation] = useState<LocationFilter>("all");
  const [localPrice, setLocalPrice] = useState<PriceFilter>("all");
  const [localSearch, setLocalSearch] = useState("");
  const [open, setOpen] = useState<Listing | null>(null);

  const type = typeFilter ?? localType;
  const setType = onTypeChange ?? setLocalType;
  const location = locationFilter ?? localLocation;
  const setLocation = onLocationChange ?? setLocalLocation;
  const price = priceFilter ?? localPrice;
  const setPrice = onPriceChange ?? setLocalPrice;
  const status = statusFilter ?? localStatus;
  const setStatus = onStatusChange ?? setLocalStatus;
  const search = searchQuery ?? localSearch;
  const setSearch = onSearchChange ?? setLocalSearch;

  const hasActiveFilters =
    type !== "all" ||
    location !== "all" ||
    price !== "all" ||
    status !== "all" ||
    search.trim().length > 0;

  const handleReset = () => {
    if (onResetFilters) {
      onResetFilters();
      return;
    }
    setLocalType("all");
    setLocalLocation("all");
    setLocalPrice("all");
    setLocalStatus("all");
    setLocalSearch("");
  };

  const filtered = listings.filter((l) => {
    if (type !== "all" && l.typeKey !== type) return false;
    if (status !== "all" && l.statusKey !== status) return false;
    if (location !== "all" && !listingMatchesLocationFilter(l, location, lang)) {
      return false;
    }
    if (price !== "all" && !listingMatchesPriceFilter(l, price)) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      const haystack =
        `${l.title[lang]} ${l.description[lang]} ${l.location[lang]}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <section id="listing" className="border-t border-[#E5E0D5] bg-[#F5F2EC] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2
            style={serifHeadingStyle}
            className="text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-4xl lg:text-[2.75rem]"
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-8 border border-[#E5E0D5] bg-white p-5 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            <div className="xl:col-span-4">
              <p className="mb-2 text-xs font-semibold text-[#57534E]">
                {copy.type}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={type === "all"}
                  onClick={() => setType("all")}
                  label={copy.all}
                />
                {typeFilterKeys.map((key) => (
                  <FilterChip
                    key={key}
                    active={type === key}
                    onClick={() => setType(key)}
                    label={listingTypeLabels[key][lang]}
                  />
                ))}
              </div>
            </div>

            <div className="xl:col-span-3">
              <p className="mb-2 text-xs font-semibold text-[#57534E]">
                {copy.location}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={location === "all"}
                  onClick={() => setLocation("all")}
                  label={copy.all}
                />
                {locationFilterKeys.map((key) => (
                  <FilterChip
                    key={key}
                    active={location === key}
                    onClick={() => setLocation(key)}
                    label={locationFilterLabels[key][lang]}
                  />
                ))}
              </div>
            </div>

            <div className="xl:col-span-3">
              <p className="mb-2 text-xs font-semibold text-[#57534E]">
                {copy.price}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <FilterChip
                  active={price === "all"}
                  onClick={() => setPrice("all")}
                  label={copy.all}
                />
                {priceFilterKeys.map((key) => (
                  <FilterChip
                    key={key}
                    active={price === key}
                    onClick={() => setPrice(key)}
                    label={priceFilterLabels[key][lang]}
                  />
                ))}
              </div>
            </div>

            <div className="xl:col-span-2">
              <p className="mb-2 text-xs font-semibold text-[#57534E]">
                {copy.search}
              </p>
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                  aria-hidden
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full border border-[#E5E0D5] bg-[#FAF8F4] py-2 pl-9 pr-3 text-sm text-[#1C1917] placeholder:text-[#57534E] focus:border-[#7C2D12] focus:bg-white focus:outline-none"
                  aria-label={copy.searchAria}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#57534E]">
                {copy.status}:
              </span>
              <FilterChip
                active={status === "all"}
                onClick={() => setStatus("all")}
                label={copy.all}
              />
              {statusFilterKeys.map((key) => (
                <FilterChip
                  key={key}
                  active={status === key}
                  onClick={() => setStatus(key)}
                  label={listingStatusLabels[key][lang]}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <p className="text-xs font-medium tabular-nums text-[#57534E]">
                {copy.found(filtered.length)}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C2D12] underline underline-offset-4 hover:text-[#1C1917]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden />
                  {copy.reset}
                </button>
              )}
              {onToggleCompare && compareIds.length > 0 && (
                <div className="flex items-center gap-3 border-l border-[#E5E0D5] pl-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[#1C1917]">
                    <GitCompare className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
                    {copy.compareBar(compareIds.length)}
                  </span>
                  {onOpenCompare && (
                    <button
                      type="button"
                      onClick={onOpenCompare}
                      className="inline-flex min-h-[34px] items-center gap-1 bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#7C2D12]"
                    >
                      {copy.compareOpen} →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              lang={lang}
              copy={copy}
              isCompared={compareIds.includes(listing.id)}
              onToggleCompare={onToggleCompare}
              onClick={() => setOpen(listing)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-[#E5E0D5] bg-white p-10 text-center">
            <p
              style={serifHeadingStyle}
              className="text-2xl font-normal text-[#1C1917]"
            >
              {copy.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[#57534E]">{copy.emptyBody}</p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center gap-1.5 border border-[#1C1917] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                {copy.reset}
              </button>
            )}
          </div>
        )}
      </Container>

      <PropertiListingDetailModal
        listing={open}
        onClose={() => setOpen(null)}
        onScheduleVisit={onScheduleVisit}
      />
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-[30px] border px-2.5 py-1 text-xs font-medium transition-colors",
        active
          ? "border-[#1C1917] bg-[#1C1917] text-white"
          : "border-[#E5E0D5] bg-white text-[#44403C] hover:border-[#7C2D12] hover:text-[#7C2D12]",
      )}
    >
      {label}
    </button>
  );
}

function ListingCard({
  listing,
  lang,
  copy,
  isCompared,
  onToggleCompare,
  onClick,
}: {
  listing: Listing;
  lang: Lang;
  copy: (typeof sectionCopy)[Lang];
  isCompared: boolean;
  onToggleCompare?: (id: string) => void;
  onClick: () => void;
}) {
  const typeLabel = listingTypeLabels[listing.typeKey][lang];

  return (
    <article className="group flex flex-col border border-[#E5E0D5] bg-white text-left transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(28,25,23,0.22)]">
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        }}
        className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#1C1917]"
      >
        <img
          src={listing.image}
          alt={listing.title[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/70 via-transparent to-transparent"
          aria-hidden
        />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="bg-[#1C1917]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F5F2EC]">
            {typeLabel}
          </span>
          <span
            className={cn(
              "border px-2.5 py-0.5 text-[11px] font-semibold",
              statusTone[listing.statusKey],
            )}
          >
            {listingStatusLabels[listing.statusKey][lang]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E]">
            <MapPin className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
            {listing.location[lang]}
          </p>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(listing.id)}
              aria-pressed={isCompared}
              className={cn(
                "inline-flex min-h-[28px] items-center gap-1 border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                isCompared
                  ? "border-[#7C2D12] bg-[#7C2D12] text-white"
                  : "border-[#E5E0D5] bg-[#FAF8F4] text-[#44403C] hover:border-[#1C1917] hover:text-[#1C1917]",
              )}
            >
              {isCompared && <Check className="h-3 w-3" aria-hidden />}
              {isCompared ? copy.compareAdded : copy.compareAdd}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClick}
          style={serifHeadingStyle}
          className="mt-2.5 text-left text-[1.6rem] font-normal leading-[1.15] text-[#1C1917] transition-colors group-hover:text-[#7C2D12]"
        >
          {listing.title[lang]}
        </button>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#57534E]">
          {listing.description[lang]}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#E5E0D5] pt-3 text-xs tabular-nums text-[#44403C]">
          {listing.landSize[lang] !== dash && (
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
              {listing.landSize[lang]}
            </span>
          )}
          {listing.buildingSize[lang] !== dash && (
            <span className="inline-flex items-center gap-1.5">
              <Home className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
              {listing.buildingSize[lang]}
            </span>
          )}
          {listing.bedrooms[lang] !== dash && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
              {listing.bedrooms[lang]}
            </span>
          )}
          {listing.bathrooms[lang] !== dash && (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-[#854D0E]" aria-hidden />
              {listing.bathrooms[lang]}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-[#E5E0D5] pt-4">
          <div className="pt-1">
            <p
              style={serifHeadingStyle}
              className="text-2xl font-normal tabular-nums leading-none text-[#1C1917]"
            >
              {listing.priceRange[lang]}
            </p>
            <p className="mt-1 text-[11px] text-[#57534E]">{copy.priceNote}</p>
          </div>
          <button
            type="button"
            onClick={onClick}
            className="inline-flex min-h-[34px] items-center gap-1 border-b border-[#7C2D12] pb-0.5 text-xs font-semibold text-[#7C2D12] transition-colors hover:border-[#1C1917] hover:text-[#1C1917]"
          >
            {copy.detail} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

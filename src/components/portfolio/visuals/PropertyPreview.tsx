import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";

export type PropertyPreviewVariant =
  | "hero"
  | "listing"
  | "detail"
  | "gallery"
  | "inquiry";

type PropertyPreviewProps = {
  variant: PropertyPreviewVariant;
  className?: string;
};

const BRAND_NAME = "GrahaNusa Properti & Karya";

const LISTINGS = [
  {
    title: { id: "Arunika Residence", en: "Arunika Residence" },
    category: { id: "Rumah siap huni", en: "Move-in ready home" },
    type: { id: "Rumah 2 lantai", en: "2-story house" },
    location: { id: "Bekasi Selatan", en: "South Bekasi" },
    price: { id: "Rp 850jt – 1,2M", en: "IDR 850M – 1.2B" },
    landSize: "120 m²",
    buildingSize: "90 m²",
    beds: "3+1",
    baths: "2",
    status: { id: "Tersedia", en: "Available" },
    statusColor: "bg-emerald-100 text-emerald-700",
    highlight: { id: "One gate", en: "One gate" },
    gradient: "from-amber-100 to-orange-200",
  },
  {
    title: { id: "Ruko Nusa Avenue", en: "Ruko Nusa Avenue" },
    category: { id: "Interior & komersial", en: "Interior & commercial" },
    type: { id: "Ruko 3 lantai", en: "3-story shophouse" },
    location: { id: "Tangerang", en: "Tangerang" },
    price: { id: "Rp 2,5M – 3,8M", en: "IDR 2.5B – 3.8B" },
    landSize: "72 m²",
    buildingSize: "144 m²",
    beds: null,
    baths: "3",
    status: { id: "Tersedia", en: "Available" },
    statusColor: "bg-emerald-100 text-emerald-700",
    highlight: { id: "Lokasi komersial", en: "Commercial hub" },
    gradient: "from-slate-100 to-slate-300",
  },
  {
    title: { id: "Kavling Bukit Asri", en: "Kavling Bukit Asri" },
    category: { id: "Kavling & lahan", en: "Plots & land" },
    type: { id: "Tanah kavling", en: "Residential land plot" },
    location: { id: "Bogor", en: "Bogor" },
    price: { id: "Rp 450jt – 680jt", en: "IDR 450M – 680M" },
    landSize: "150–200 m²",
    buildingSize: null,
    beds: null,
    baths: null,
    status: { id: "Pre-order", en: "Pre-order" },
    statusColor: "bg-amber-100 text-amber-700",
    highlight: { id: "View pegunungan", en: "Mountain view" },
    gradient: "from-green-100 to-emerald-200",
  },
  {
    title: { id: "Villa Sagara", en: "Villa Sagara" },
    category: { id: "Rumah siap huni", en: "Move-in ready home" },
    type: { id: "Villa investasi", en: "Investment villa" },
    location: { id: "Puncak, Bogor", en: "Puncak, Bogor" },
    price: { id: "Rp 3,2M – 4,5M", en: "IDR 3.2B – 4.5B" },
    landSize: "300 m²",
    buildingSize: "180 m²",
    beds: "4",
    baths: "3",
    status: { id: "Tersedia", en: "Available" },
    statusColor: "bg-emerald-100 text-emerald-700",
    highlight: { id: "Area wisata", en: "Tourism area" },
    gradient: "from-sky-100 to-blue-200",
  },
  {
    title: { id: "Renovasi Rumah Cendana", en: "Cendana Home Renovation" },
    category: { id: "Renovasi & bangun", en: "Renovation & build" },
    type: { id: "Paket renovasi", en: "Renovation package" },
    location: { id: "Depok", en: "Depok" },
    price: { id: "Mulai Rp 150jt", en: "From IDR 150M" },
    landSize: "90 m²",
    buildingSize: "70→110 m²",
    beds: "2→3",
    baths: "1→2",
    status: { id: "Slot proyek", en: "Project slot" },
    statusColor: "bg-blue-100 text-blue-700",
    highlight: { id: "Before/after", en: "Before/after" },
    gradient: "from-rose-100 to-pink-200",
  },
  {
    title: {
      id: "Interior Apartemen Senopati",
      en: "Senopati Apartment Interior",
    },
    category: { id: "Interior & komersial", en: "Interior & commercial" },
    type: { id: "Paket interior", en: "Interior package" },
    location: { id: "Jakarta Selatan", en: "South Jakarta" },
    price: { id: "Mulai Rp 85jt", en: "From IDR 85M" },
    landSize: null,
    buildingSize: "45 m²",
    beds: "1",
    baths: "1",
    status: { id: "Slot terbatas", en: "Limited slots" },
    statusColor: "bg-violet-100 text-violet-700",
    highlight: { id: "Desain compact", en: "Compact design" },
    gradient: "from-violet-100 to-purple-200",
  },
];

const TYPE_FILTERS = {
  id: ["Semua", "Rumah", "Kavling", "Renovasi", "Interior"],
  en: ["All", "House", "Land Plot", "Renovation", "Interior"],
};
const LOCATION_FILTERS = {
  id: ["Semua", "Bekasi", "Tangerang", "Bogor", "Jaksel"],
  en: ["All", "Bekasi", "Tangerang", "Bogor", "South Jakarta"],
};
const STATUS_FILTERS = {
  id: ["Semua", "Tersedia", "Pre-order", "Slot terbatas"],
  en: ["All", "Available", "Pre-order", "Limited slots"],
};

const SPECS = [
  { label: { id: "Luas tanah", en: "Land area" }, value: { id: "120 m²", en: "120 m²" } },
  { label: { id: "Luas bangunan", en: "Building area" }, value: { id: "90 m²", en: "90 m²" } },
  { label: { id: "Kamar tidur", en: "Bedrooms" }, value: { id: "3 + 1", en: "3 + 1" } },
  { label: { id: "Kamar mandi", en: "Bathrooms" }, value: { id: "2", en: "2" } },
  { label: { id: "Status", en: "Status" }, value: { id: "Tersedia", en: "Available" } },
  {
    label: { id: "Kisaran harga", en: "Price range" },
    value: { id: "Rp 850jt – 1,2M", en: "IDR 850M – 1.2B" },
  },
];

const NEARBY = {
  id: ["Tol 15 menit", "Pasar 10 menit", "Sekolah 5 menit"],
  en: ["Toll road 15 min", "Market 10 min", "School 5 min"],
};

const INQUIRY_FIELDS = {
  id: [
    "Nama lengkap",
    "Nomor WhatsApp",
    "Unit / proyek pilihan",
    "Kebutuhan (beli / renovasi / interior)",
    "Jadwal survei / konsultasi",
    "Catatan tambahan",
  ],
  en: [
    "Full name",
    "WhatsApp number",
    "Selected unit / project",
    "Inquiry type (buy / renovate / interior)",
    "Preferred visit / consultation",
    "Additional notes",
  ],
};

export function PropertyPreview({
  variant,
  className,
}: PropertyPreviewProps) {
  return (
    <div className={cn("flex h-full min-h-[180px] flex-col", className)}>
      {variant === "hero" && <HeroPreview />}
      {variant === "listing" && <ListingPreview />}
      {variant === "detail" && <DetailPreview />}
      {variant === "gallery" && <GalleryPreview />}
      {variant === "inquiry" && <InquiryPreview />}
    </div>
  );
}

function HeroPreview() {
  const { lang } = useLang();
  const featured = LISTINGS[0];

  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-[#0F4C5C] via-teal-900 to-brand-navy p-4 text-white">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-emerald-400/80" />
          <span className="text-[9px] font-semibold tracking-wide">
            {BRAND_NAME}
          </span>
        </div>
        <div className="flex gap-2">
          <span className="text-[8px] text-emerald-200">
            {lang === "id" ? "Listing" : "Listings"}
          </span>
          <span className="text-[8px] text-emerald-200">
            {lang === "id" ? "Area" : "Areas"}
          </span>
          <span className="text-[8px] text-emerald-200">
            {lang === "id" ? "Kontak" : "Contact"}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-[8px] font-medium uppercase tracking-wider text-emerald-300">
          {lang === "id"
            ? "Hunian, Kavling, Renovasi & Interior"
            : "Homes, Land Plots, Renovation & Interior"}
        </p>
        <h3 className="mt-1 text-xs font-bold leading-tight">
          {lang === "id"
            ? "Temukan hunian dan proyek dengan informasi yang lebih jelas"
            : "Find homes and property projects with clearer specifications"}
        </h3>
        <p className="mt-1.5 text-[9px] leading-relaxed text-emerald-100/90">
          {lang === "id"
            ? "Spesifikasi rapi, galeri terstruktur, survei lokasi lebih mudah dijadwalkan — untuk keluarga, investor, dan pemilik rumah."
            : "Structured specs, organized galleries, and effortless site-visit scheduling — for families, investors, and homeowners."}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {(lang === "id"
            ? [
                "Spesifikasi tertulis",
                "Galeri terstruktur",
                "Konsultasi tidak mengikat",
              ]
            : ["Written specs", "Structured gallery", "Non-binding consultation"]
          ).map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-white/10 px-2 py-0.5 text-[6px] text-emerald-100"
            >
              {badge}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex gap-2">
          <span className="rounded-md bg-cta-gradient px-2.5 py-1 text-[8px] font-semibold text-white">
            {lang === "id" ? "Jadwalkan Survei Lokasi" : "Schedule Site Visit"}
          </span>
          <span className="rounded-md border border-white/30 px-2.5 py-1 text-[8px] text-white/90">
            {lang === "id" ? "Lihat Semua Listing" : "View All Listings"}
          </span>
        </div>
        <p className="mt-1.5 text-[6px] text-emerald-200/80">
          {lang === "id"
            ? "Harga kisaran — konfirmasi terbaru via tim kami."
            : "Indicative pricing — confirm latest rates with our team."}
        </p>
      </div>
      <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 p-2">
        <div
          className={cn(
            "h-10 w-14 shrink-0 rounded bg-gradient-to-br",
            featured.gradient,
          )}
        />
        <div className="min-w-0 flex-1">
          <p className="text-[7px] font-medium text-emerald-300">
            {pick(featured.category, lang)}
          </p>
          <p className="truncate text-[8px] font-semibold">
            {pick(featured.title, lang)}
          </p>
          <p className="text-[7px] text-emerald-200">
            {pick(featured.type, lang)} · {pick(featured.location, lang)}
          </p>
          <p className="text-[7px] font-medium text-emerald-300">
            {pick(featured.price, lang)}
          </p>
        </div>
        <span className="shrink-0 rounded bg-emerald-500/30 px-1.5 py-0.5 text-[6px] text-emerald-100">
          Featured
        </span>
      </div>
    </div>
  );
}

function ListingPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full flex-col bg-brand-light p-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold text-brand-navy">
            {lang === "id"
              ? "Semua Listing & Proyek"
              : "All Listings & Projects"}
          </p>
          <p className="text-[7px] text-brand-muted">
            {lang === "id"
              ? "Bandingkan spesifikasi sebelum menghubungi kami"
              : "Compare specifications before reaching out"}
          </p>
        </div>
        <span className="text-[6px] text-brand-muted">
          {lang === "id" ? "6 proyek contoh" : "6 sample projects"}
        </span>
      </div>
      <div className="mt-1.5 space-y-1">
        <div className="flex flex-wrap gap-1">
          {TYPE_FILTERS[lang].map((filter, i) => (
            <span
              key={filter}
              className={cn(
                "rounded px-1.5 py-0.5 text-[6px]",
                i === 0
                  ? "bg-[#0F4C5C] text-white"
                  : "bg-white text-brand-muted",
              )}
            >
              {filter}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {LOCATION_FILTERS[lang].map((filter, i) => (
            <span
              key={filter}
              className={cn(
                "rounded px-1.5 py-0.5 text-[5px]",
                i === 0
                  ? "bg-[#2D6A4F] text-white"
                  : "border border-brand-border bg-white text-brand-muted",
              )}
            >
              {filter}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {STATUS_FILTERS[lang].map((filter, i) => (
            <span
              key={filter}
              className={cn(
                "rounded px-1.5 py-0.5 text-[5px]",
                i === 0
                  ? "bg-brand-navy text-white"
                  : "border border-brand-border bg-white text-brand-muted",
              )}
            >
              {filter}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
        {LISTINGS.map((listing) => (
          <div
            key={listing.title.id}
            className="flex flex-col overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm"
          >
            <div
              className={cn("relative h-7 bg-gradient-to-br", listing.gradient)}
            >
              <span className="absolute left-1 top-1 rounded bg-white/90 px-1 py-0.5 text-[4px] font-medium text-brand-navy">
                {pick(listing.category, lang)}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-1">
              <span
                className={cn(
                  "w-fit rounded px-1 py-0.5 text-[4px] font-medium",
                  listing.statusColor,
                )}
              >
                {pick(listing.status, lang)}
              </span>
              <p className="mt-0.5 text-[5px] font-semibold leading-tight text-brand-navy">
                {pick(listing.title, lang)}
              </p>
              <p className="text-[4px] text-brand-muted">
                {pick(listing.location, lang)}
              </p>
              <p className="text-[4px] font-medium text-[#2D6A4F]">
                {pick(listing.price, lang)}
              </p>
              <div className="mt-0.5 flex flex-wrap gap-0.5">
                {listing.landSize && (
                  <span className="rounded bg-brand-light px-1 text-[3px] text-brand-muted">
                    {lang === "id" ? "LT" : "LA"} {listing.landSize}
                  </span>
                )}
                {listing.buildingSize && (
                  <span className="rounded bg-brand-light px-1 text-[3px] text-brand-muted">
                    {lang === "id" ? "LB" : "BA"} {listing.buildingSize}
                  </span>
                )}
                {listing.beds && (
                  <span className="rounded bg-brand-light px-1 text-[3px] text-brand-muted">
                    {listing.beds} {lang === "id" ? "KT" : "BR"}
                  </span>
                )}
              </div>
              <span className="mt-0.5 w-fit rounded bg-amber-50 px-1 text-[3px] text-amber-700">
                {pick(listing.highlight, lang)}
              </span>
              <div className="mt-auto flex gap-0.5 pt-1">
                <span className="flex-1 rounded bg-brand-light py-0.5 text-center text-[3px] font-medium text-brand-navy">
                  {lang === "id" ? "Detail" : "Details"}
                </span>
                <span className="rounded bg-emerald-500 px-1 py-0.5 text-[3px] text-white">
                  WA
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full flex-col bg-white p-3">
      <div className="flex gap-2">
        <div className="h-16 w-24 shrink-0 rounded-lg bg-gradient-to-br from-amber-100 to-orange-200" />
        <div className="min-w-0 flex-1">
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[6px] font-medium text-emerald-700">
            {lang === "id" ? "Tersedia" : "Available"}
          </span>
          <p className="mt-0.5 text-[9px] font-bold text-brand-navy">
            Arunika Residence
          </p>
          <p className="text-[7px] text-brand-muted">
            {lang === "id"
              ? "Rumah siap huni · Bekasi Selatan"
              : "Move-in ready home · South Bekasi"}
          </p>
          <p className="mt-0.5 text-[8px] font-semibold text-[#2D6A4F]">
            {lang === "id" ? "Rp 850jt – 1,2M" : "IDR 850M – 1.2B"}
          </p>
          <p className="text-[5px] text-brand-muted">
            {lang === "id"
              ? "Kisaran harga — konfirmasi via admin"
              : "Indicative range — confirm via admin"}
          </p>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {SPECS.map((spec) => (
          <div
            key={spec.label.id}
            className="rounded border border-brand-border bg-brand-light p-1.5"
          >
            <p className="text-[5px] text-brand-muted">
              {pick(spec.label, lang)}
            </p>
            <p className="text-[6px] font-semibold text-brand-navy">
              {pick(spec.value, lang)}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-[6px] leading-relaxed text-brand-muted">
        {lang === "id"
          ? "Cluster hunian 2 lantai dengan taman komunal dan one gate. Cocok untuk keluarga muda yang butuh hunian siap huni."
          : "2-story residential cluster with a communal park and one-gate security. Ideal for young families seeking a move-in ready home."}
      </p>
      <div className="mt-1 flex flex-wrap gap-1">
        {NEARBY[lang].map((item) => (
          <span
            key={item}
            className="rounded bg-brand-light px-1.5 py-0.5 text-[5px] text-brand-muted"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-1.5 pt-2">
        <span className="flex-1 rounded-md bg-cta-gradient py-1 text-center text-[7px] font-semibold text-white">
          {lang === "id" ? "Jadwalkan Survei Lokasi" : "Schedule Site Visit"}
        </span>
        <span className="rounded-md bg-emerald-500 px-2 py-1 text-[7px] font-semibold text-white">
          WhatsApp
        </span>
      </div>
    </div>
  );
}

function GalleryPreview() {
  const { lang } = useLang();
  const photos = [
    {
      label: { id: "Eksterior", en: "Exterior" },
      gradient: "from-amber-100 to-orange-200",
    },
    {
      label: { id: "Ruang tamu", en: "Living room" },
      gradient: "from-slate-100 to-slate-200",
    },
    {
      label: { id: "Dapur", en: "Kitchen" },
      gradient: "from-rose-50 to-rose-100",
    },
    {
      label: { id: "Kamar tidur", en: "Bedroom" },
      gradient: "from-sky-50 to-blue-100",
    },
    {
      label: { id: "Taman", en: "Garden" },
      gradient: "from-green-100 to-emerald-200",
    },
    {
      label: { id: "Before/after", en: "Before/after" },
      gradient: "from-rose-100 to-pink-200",
    },
  ];

  return (
    <div className="flex h-full flex-col bg-brand-light p-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold text-brand-navy">
            {lang === "id" ? "Galeri Proyek" : "Project Gallery"}
          </p>
          <p className="text-[7px] text-brand-muted">
            {lang === "id"
              ? "Arunika Residence — contoh visual"
              : "Arunika Residence — visual sample"}
          </p>
        </div>
        <span className="text-[6px] text-brand-blue">
          {lang === "id" ? "Lihat semua →" : "View all →"}
        </span>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
        {photos.map((photo, i) => (
          <div
            key={photo.label.id}
            className={cn(
              "relative overflow-hidden rounded-lg",
              i === 0 && "col-span-2 row-span-2",
            )}
          >
            <div
              className={cn(
                "h-full min-h-[28px] bg-gradient-to-br",
                photo.gradient,
                i === 0 && "min-h-[60px]",
              )}
            />
            <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1 py-0.5 text-[5px] text-white">
              {pick(photo.label, lang)}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[5px] text-brand-muted">
        {lang === "id"
          ? "Foto contoh — kondisi aktual dikonfirmasi saat survei."
          : "Sample photos — actual condition confirmed during site visit."}
      </p>
      <div className="mt-1 flex justify-center gap-1">
        {[0, 1, 2].map((dot) => (
          <div
            key={dot}
            className={cn(
              "h-1 w-1 rounded-full",
              dot === 0 ? "bg-[#2D6A4F]" : "bg-slate-300",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function InquiryPreview() {
  const { lang } = useLang();
  return (
    <div className="flex h-full gap-2 bg-brand-light p-3">
      <div className="flex flex-1 flex-col rounded-lg border border-brand-border bg-white p-2">
        <p className="text-[9px] font-semibold text-brand-navy">
          {lang === "id"
            ? "Form Survei & Konsultasi"
            : "Site Visit & Consultation Form"}
        </p>
        <p className="text-[7px] text-brand-muted">
          {lang === "id"
            ? "Pilih proyek — tim kami konfirmasi jadwal"
            : "Select a project — our team will confirm the schedule"}
        </p>
        <div className="mt-1.5 space-y-1">
          {INQUIRY_FIELDS[lang].map((field) => (
            <div key={field}>
              <p className="text-[5px] text-brand-muted">{field}</p>
              <div className="mt-0.5 h-2.5 rounded border border-brand-border bg-brand-light" />
            </div>
          ))}
        </div>
        <span className="mt-1.5 rounded-md bg-cta-gradient py-1 text-center text-[7px] font-semibold text-white">
          {lang === "id"
            ? "Kirim Permintaan Survei"
            : "Submit Visit Request"}
        </span>
        <p className="mt-1 text-[5px] leading-tight text-brand-muted">
          {lang === "id"
            ? "Konsultasi awal tidak mengikat. Informasi hanya untuk follow-up inquiry."
            : "Initial consultation is non-binding. Details are used only for inquiry follow-up."}
        </p>
      </div>
      <div className="flex w-16 flex-col justify-center gap-1.5">
        <div className="rounded-lg bg-emerald-500 p-1.5 text-center">
          <p className="text-[6px] font-semibold text-white">WhatsApp</p>
          <p className="text-[5px] text-emerald-100">
            {lang === "id" ? "Jadwalkan survei" : "Schedule visit"}
          </p>
        </div>
        <div className="rounded-lg border border-brand-border bg-white p-1.5 text-center">
          <p className="text-[6px] font-semibold text-brand-navy">
            {lang === "id" ? "Telepon" : "Phone"}
          </p>
          <p className="text-[5px] text-brand-muted">Sales office</p>
        </div>
        <div className="rounded border border-dashed border-brand-border bg-white p-1">
          <p className="text-[5px] leading-tight text-brand-muted">
            <span className="font-semibold text-brand-navy">FAQ:</span>{" "}
            {lang === "id"
              ? "Survei lokasi? Harga berubah? Konsultasi dulu?"
              : "Site visit? Price changes? Consult first?"}
          </p>
        </div>
        <p className="text-[4px] text-brand-muted">
          {lang === "id"
            ? "Data contoh · AppVibe Studio"
            : "Sample data · AppVibe Studio"}
        </p>
      </div>
    </div>
  );
}
import { cn } from "@/lib/cn";
import { useLang } from "@/i18n/use-lang";

export type IndustryCategory =
  | "all"
  | "jasa"
  | "kesehatan"
  | "properti"
  | "edukasi"
  | "umkm"
  | "travel";

export type CategoryOption = {
  id: IndustryCategory;
  label: string;
  labelEn: string;
};

export const categoryOptions: CategoryOption[] = [
  { id: "all", label: "Semua", labelEn: "All" },
  { id: "jasa", label: "Jasa & Profesional", labelEn: "Services & Consulting" },
  { id: "kesehatan", label: "Kesehatan & Klinik", labelEn: "Health & Clinic" },
  { id: "properti", label: "Properti & Konstruksi", labelEn: "Property & Construction" },
  { id: "edukasi", label: "Edukasi & Personal Brand", labelEn: "Education & Personal Brand" },
  { id: "umkm", label: "UMKM & Kuliner", labelEn: "SME & Culinary" },
  { id: "travel", label: "Travel & Hospitality", labelEn: "Travel & Hospitality" },
];

type IndustriesFilterProps = {
  active: IndustryCategory;
  onChange: (c: IndustryCategory) => void;
};

export function IndustriesFilter({ active, onChange }: IndustriesFilterProps) {
  const { lang } = useLang();

  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label={lang === "id" ? "Filter kategori industri" : "Industry category filter"}
    >
      {categoryOptions.map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(c.id)}
            className={cn(
              "min-h-[42px] rounded-md border px-4 py-2 text-sm font-medium transition-all duration-200",
              isActive
                ? "border-obsidian bg-obsidian text-mint-glow shadow-sm"
                : "border-av-border bg-av-surface text-av-secondary hover:border-petrol hover:text-av-ink",
            )}
          >
            {lang === "id" ? c.label : c.labelEn}
          </button>
        );
      })}
    </div>
  );
}

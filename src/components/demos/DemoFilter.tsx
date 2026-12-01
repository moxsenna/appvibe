import { useMemo } from "react";
import { Layers, Search, X } from "lucide-react";
import { demoFilters, demos } from "@/lib/demos";
import type { DemoCategory } from "@/types/demo";
import { cn } from "@/lib/cn";
import { useDict } from "@/i18n/use-dict";
import { useLang } from "@/i18n/use-lang";

type DemoFilterProps = {
  activeCategory: DemoCategory | "all";
  searchQuery: string;
  resultCount: number;
  onCategoryChange: (category: DemoCategory | "all") => void;
  onSearchChange: (query: string) => void;
};

export function DemoFilter({
  activeCategory,
  searchQuery,
  resultCount,
  onCategoryChange,
  onSearchChange,
}: DemoFilterProps) {
  const { lang } = useLang();
  const { common, pages } = useDict();
  const filterCopy = pages.demoIndex.filter;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: demos.length };
    for (const demo of demos) {
      counts[demo.category] = (counts[demo.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-av-border bg-av-surface p-5 shadow-card sm:p-6">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={lang === "id" ? "Filter kategori demo" : "Demo category filter"}
      >
        {demoFilters.map((filter) => {
          const isActive = activeCategory === filter.category;
          const count = categoryCounts[filter.category] ?? 0;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={cn(
                "inline-flex min-h-[42px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "border-obsidian bg-obsidian text-mint-glow shadow-sm"
                  : "border-av-border bg-editorial-paper/60 text-av-secondary hover:border-petrol hover:text-av-ink",
              )}
              onClick={() => onCategoryChange(filter.category)}
            >
              <span>{common.demoFilters[filter.id]}</span>
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
                  isActive
                    ? "bg-mint-glow/15 text-mint-glow"
                    : "bg-av-surface text-av-secondary",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 border-t border-av-border-soft pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-av-muted"
            aria-hidden
          />
          <input
            type="search"
            value={searchQuery}
            placeholder={filterCopy.searchPlaceholder}
            className="w-full rounded-md border border-av-border bg-editorial-paper/50 py-2.5 pl-10 pr-10 text-sm text-av-ink placeholder:text-av-muted transition-colors focus:border-petrol focus:bg-av-surface focus:outline-none focus:ring-2 focus:ring-mint-rim/55"
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label={filterCopy.searchAriaLabel}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={lang === "id" ? "Hapus pencarian" : "Clear search"}
              className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-av-muted transition-colors hover:bg-av-border-soft hover:text-av-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          )}
        </div>
        <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-petrol tabular-nums">
          <Layers className="h-3.5 w-3.5 text-teal-ink" aria-hidden />
          {filterCopy.resultCount.replace("{{n}}", String(resultCount))}
        </p>
      </div>
    </div>
  );
}

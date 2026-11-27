import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  projects,
  projectCategoryKeys,
  projectCategoryLabels,
  type Project,
  type ProjectCategoryKey,
} from "@/data/demos/company-profile/projects";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { CompanyProfilePortfolioModal } from "@/components/demos/company-profile/CompanyProfilePortfolioModal";
import { useLang } from "@/i18n/use-lang";

const copy = {
  id: {
    title: "Rekam proyek lintas sektor bisnis jasa & distribusi",
    subtitle:
      "Saring berdasarkan kategori industri atau buka arsip proyek untuk menelaah tantangan awal, pendekatan kerja, dan dampak terukurnya.",
    all: "Semua Kategori",
    detail: "Baca Dossier",
    emptyTitle: "Belum ada proyek di kategori ini",
    emptyBody: "Pilih kategori lain di atas untuk melihat studi proyek.",
  },
  en: {
    title: "Selected engagements across service & distribution sectors",
    subtitle:
      "Filter by industry category or open any engagement dossier to review the initial challenge, approach, and measurable outcomes.",
    all: "All Categories",
    detail: "Read Dossier",
    emptyTitle: "No projects in this category",
    emptyBody: "Select another category above to inspect engagements.",
  },
} as const;

/**
 * Filterable architectural portfolio grid with `/images/demo/company-project-*.webp` imagery.
 */
export function CompanyProfilePortfolio() {
  const { lang } = useLang();
  const t = copy[lang];
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategoryKey>(
    "all",
  );
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const filters: ({ id: "all" } | { id: ProjectCategoryKey })[] = [
    { id: "all" },
    ...projectCategoryKeys.map((c) => ({ id: c })),
  ];

  return (
    <section
      id="portfolio"
      className="section-padding border-b border-[#E2E0D8] bg-[#F5F4F0]"
    >
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-normal leading-tight tracking-[-0.02em] text-[#111315] sm:text-3xl lg:text-[2.125rem] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-[#D6D3C9] pb-4"
          role="tablist"
          aria-label={t.title}
        >
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            const label =
              f.id === "all" ? t.all : projectCategoryLabels[f.id][lang];
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={cn(
                  "rounded-[2px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  isActive
                    ? "border-[#111315] bg-[#111315] text-white"
                    : "border-[#D6D3C9] bg-white text-[#2F343A] hover:border-[#111315] hover:text-[#111315]",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setOpenProject(project)}
              className="group flex flex-col border border-[#D6D3C9] bg-white text-left transition-colors hover:border-[#111315]"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#111315]">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-center justify-between border-y border-[#E2E0D8] bg-[#FAF9F6] px-5 py-2.5 text-xs">
                <span className="font-semibold text-[#065F46]">
                  {projectCategoryLabels[project.category][lang]}
                </span>
                <span className="font-mono tabular-nums text-[#575D66]">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-normal leading-snug text-[#111315] group-hover:text-[#065F46]">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2F343A]">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E0D8] pt-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#575D66]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    {project.location[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#065F46]">
                    {t.detail}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 border border-[#D6D3C9] bg-white p-8 text-center">
            <p className="font-display text-lg text-[#111315]">
              {t.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[#575D66]">{t.emptyBody}</p>
          </div>
        )}
      </Container>

      <CompanyProfilePortfolioModal
        project={openProject}
        onClose={() => setOpenProject(null)}
        lang={lang}
      />
    </section>
  );
}

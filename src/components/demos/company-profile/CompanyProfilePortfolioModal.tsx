import { useEffect } from "react";
import { X, MapPin, Calendar, Clock, Check } from "lucide-react";
import type { Project } from "@/data/demos/company-profile/projects";
import { projectCategoryLabels } from "@/data/demos/company-profile/projects";
import type { Lang } from "@/i18n/types";

const labels = {
  id: {
    close: "Tutup dossier proyek",
    challenge: "Tantangan",
    approach: "Pendekatan",
    outcome: "Hasil Terukur",
    scope: "Ruang Lingkup Deliverable",
  },
  en: {
    close: "Close project dossier",
    challenge: "Challenge",
    approach: "Approach",
    outcome: "Measurable Outcome",
    scope: "Scope of Deliverables",
  },
} as const;

type CompanyProfilePortfolioModalProps = {
  project: Project | null;
  onClose: () => void;
  lang: Lang;
};

/**
 * Architectural dossier modal for viewing full project case details.
 */
export function CompanyProfilePortfolioModal({
  project,
  onClose,
  lang,
}: CompanyProfilePortfolioModalProps) {
  const t = labels[lang];

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-[#111315]/70 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#111315] bg-white shadow-2xl">
        <div className="relative h-52 overflow-hidden bg-[#111315] sm:h-60">
          <img
            src={project.image}
            alt={project.title[lang]}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#111315] bg-white text-[#111315] transition-colors hover:bg-[#F5F4F0]"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E2E0D8] bg-[#F5F4F0] px-6 py-3 text-xs">
          <span className="font-semibold text-[#065F46]">
            {projectCategoryLabels[project.category][lang]}
          </span>
          <div className="flex flex-wrap gap-4 font-mono tabular-nums text-[#575D66]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {project.location[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden />
              {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {project.duration[lang]}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="modal-title"
            className="font-display text-2xl font-normal leading-snug text-[#111315] sm:text-3xl"
          >
            {project.title[lang]}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#2F343A] sm:text-base">
            {project.summary[lang]}
          </p>

          <dl className="mt-6 divide-y divide-[#E2E0D8] border-y border-[#111315]">
            <DetailBlock label={t.challenge} body={project.challenge[lang]} />
            <DetailBlock label={t.approach} body={project.approach[lang]} />
            <DetailBlock label={t.outcome} body={project.outcome[lang]} highlight />
          </dl>

          <div className="mt-6 border border-[#E2E0D8] bg-[#FAF9F6] p-5">
            <p className="text-xs font-semibold text-[#111315]">{t.scope}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.scope[lang].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#2F343A]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#065F46]"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailBlock({
  label,
  body,
  highlight = false,
}: {
  label: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <div className="py-4">
      <dt
        className={
          highlight
            ? "text-xs font-semibold text-[#065F46]"
            : "text-xs font-semibold text-[#111315]"
        }
      >
        {label}
      </dt>
      <dd className="mt-1.5 text-sm leading-relaxed text-[#2F343A]">{body}</dd>
    </div>
  );
}

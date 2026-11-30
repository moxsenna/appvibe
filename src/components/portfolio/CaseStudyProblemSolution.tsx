import type { PortfolioItem } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/i18n/use-lang";
import { pick } from "@/i18n/localized";
import type { Lang } from "@/i18n/types";

const copy: Record<
  Lang,
  {
    problemTitle: string;
    solutionTitle: string;
    techNoteLabel: string;
    techNoteBody: string;
  }
> = {
  id: {
    problemTitle: "Masalah bisnis",
    solutionTitle: "Solusi yang dibangun",
    techNoteLabel: "Pendekatan teknis: ",
    techNoteBody:
      "Dibangun responsif dengan web modern dan siap dikembangkan bertahap sesuai kebutuhan bisnis Anda.",
  },
  en: {
    problemTitle: "Business problem",
    solutionTitle: "What was built",
    techNoteLabel: "Technical approach: ",
    techNoteBody:
      "Built responsive on a modern web stack, ready to grow in stages as your business needs evolve.",
  },
};

type CaseStudyProblemSolutionProps = {
  item: PortfolioItem;
};

export function CaseStudyProblemSolution({
  item,
}: CaseStudyProblemSolutionProps) {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="bg-av-surface">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-xl border border-av-border bg-editorial-paper/60 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-obsidian font-mono text-xs font-semibold text-mint-glow">
                  01
                </span>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-petrol">
                  {t.problemTitle}
                </h2>
              </div>
              <p className="mt-5 max-w-[56ch] font-onest text-xl font-semibold leading-snug tracking-tight text-av-ink sm:text-2xl">
                {pick(item.businessProblem, lang)}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-av-border bg-av-canvas p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-petrol/25 bg-av-surface font-mono text-xs font-semibold text-petrol">
                    02
                  </span>
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-av-signal">
                    {t.solutionTitle}
                  </h2>
                </div>
                <p className="mt-5 border-l-2 border-av-signal pl-4 text-[15px] leading-relaxed text-av-text">
                  {pick(item.solution, lang)}
                </p>
              </div>
              <p className="mt-6 border-t border-av-border pt-4 text-sm leading-relaxed text-av-secondary">
                <span className="font-semibold text-av-ink">
                  {t.techNoteLabel}
                </span>
                {t.techNoteBody}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

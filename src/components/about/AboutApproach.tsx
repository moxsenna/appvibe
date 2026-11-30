import { processSteps } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { KineticText } from "@/components/motion/KineticText";
import { useLang } from "@/i18n/use-lang";
import { useDict } from "@/i18n/use-dict";
import { pick } from "@/i18n/localized";
import { Reveal } from "@/components/ui/Reveal";

export function AboutApproach() {
  const { lang } = useLang();
  const dict = useDict();
  const approach = dict.pages.about.approach;

  return (
    <section className="border-t border-av-border bg-av-surface">
      <Container className="py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="av-eyebrow text-av-signal">{approach.eyebrow}</p>
          <KineticText
            as="h2"
            className="mt-3 font-onest text-display-md font-bold tracking-tight text-av-ink"
          >
            {approach.title}
          </KineticText>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-av-text">
            {approach.subtitle}
          </p>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, idx) => (
            <Reveal key={step.id} delay={Math.min(idx % 3, 2) * 80}>
              <li className="h-full rounded-xl border border-av-border bg-editorial-paper/60 p-6 transition-colors hover:border-petrol/40">
                <p className="font-mono text-xs font-semibold text-av-signal">
                  {String(step.step).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-onest text-base font-bold text-av-ink">
                  {pick(step.title, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-av-secondary">
                  {pick(step.description, lang)}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

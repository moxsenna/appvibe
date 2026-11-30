import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { KineticText } from "@/components/motion/KineticText";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string | ReactNode;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h1" | "h2" | "h3";
  kinetic?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleAs: TitleTag = "h2",
  kinetic = true,
}: SectionHeaderProps) {
  const titleClassName = cn(
    "font-onest text-2xl font-bold leading-tight tracking-[-0.025em] text-av-ink sm:text-3xl lg:text-4xl",
    "[[data-surface='obsidian']_&]:text-[#F1F9F7]",
    eyebrow && "mt-3",
  );

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal y={12}>
          <p
            className={cn(
              "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-av-signal",
              "[[data-surface='obsidian']_&]:text-mint-glow",
              align === "center" && "justify-center",
            )}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-av-signal [[data-surface='obsidian']_&]:bg-mint-rim [[data-surface='obsidian']_&]:shadow-[0_0_8px_rgba(94,234,212,0.85)]"
            />
            {eyebrow}
          </p>
        </Reveal>
      )}

      {kinetic ? (
        <KineticText
          as={TitleTag}
          splitBy="words"
          triggerStart="top 88%"
          className={titleClassName}
        >
          {title}
        </KineticText>
      ) : (
        <TitleTag className={titleClassName}>{title}</TitleTag>
      )}

      {description && (
        <Reveal delay={80} y={14}>
          <p
            className={cn(
              "mt-4 max-w-[65ch] text-base leading-relaxed text-av-text sm:text-lg",
              "[[data-surface='obsidian']_&]:text-[#A8C9C3]",
              align === "center" && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

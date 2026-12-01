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
    "[[data-surface='obsidian']_&]:text-[#F6F7F8] [[data-surface='obsidian']_[data-surface='light']_&]:text-av-ink",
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
              "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-ink",
              "[[data-surface='obsidian']_&]:text-mint-glow [[data-surface='obsidian']_[data-surface='light']_&]:text-teal-ink",
              align === "center" && "justify-center",
            )}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-teal-ink [[data-surface='obsidian']_&]:bg-mint-rim [[data-surface='obsidian']_&]:shadow-[0_0_8px_rgba(127,179,188,0.85)] [[data-surface='obsidian']_[data-surface='light']_&]:bg-teal-ink [[data-surface='obsidian']_[data-surface='light']_&]:shadow-none"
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
              "[[data-surface='obsidian']_&]:text-[#CBD5DC] [[data-surface='obsidian']_[data-surface='light']_&]:text-av-text",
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

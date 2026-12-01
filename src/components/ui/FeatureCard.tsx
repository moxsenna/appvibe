import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";

type FeatureCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  eyebrow?: string;
  variant?: "light" | "obsidian";
  children?: ReactNode;
  className?: string;
};

export function FeatureCard({
  title,
  description,
  icon: Icon,
  eyebrow,
  variant = "light",
  children,
  className,
}: FeatureCardProps) {
  const isObsidian = variant === "obsidian";

  return (
    <Card
      hover
      variant={variant}
      className={cn("group relative flex flex-col gap-4 overflow-hidden", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:hidden",
          isObsidian
            ? "bg-gradient-to-r from-mint-rim via-mint-glow to-mint-rim"
            : "bg-gradient-to-r from-petrol via-av-signal to-mint-rim [[data-surface='obsidian']_&]:from-mint-rim [[data-surface='obsidian']_&]:via-mint-glow [[data-surface='obsidian']_&]:to-mint-rim",
        )}
      />

      <div className="flex items-start justify-between gap-3">
        {Icon && (
          <span
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-md border transition-colors duration-300",
              isObsidian
                ? "border-mint-rim/25 bg-obsidian/75 text-mint-glow group-hover:border-mint-glow/55 group-hover:bg-mint-glow group-hover:text-obsidian"
                : "border-av-border bg-editorial-paper text-petrol group-hover:border-teal-ink/40 group-hover:bg-petrol group-hover:text-mint-glow [[data-surface='obsidian']_&]:border-mint-rim/25 [[data-surface='obsidian']_&]:bg-obsidian/75 [[data-surface='obsidian']_&]:text-mint-glow [[data-surface='obsidian']_&]:group-hover:bg-mint-glow [[data-surface='obsidian']_&]:group-hover:text-obsidian",
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </span>
        )}
        {eyebrow && (
          <span
            className={cn(
              "font-mono text-[10px] font-medium uppercase tracking-[0.14em]",
              isObsidian
                ? "text-mint-glow"
                : "text-teal-ink [[data-surface='obsidian']_&]:text-mint-glow",
            )}
          >
            {eyebrow}
          </span>
        )}
      </div>

      <div>
        <h3
          className={cn(
            "text-lg font-semibold tracking-tight transition-colors",
            isObsidian
              ? "text-[#F6F7F8] group-hover:text-mint-glow"
              : "text-av-ink group-hover:text-petrol [[data-surface='obsidian']_&]:text-[#F6F7F8] [[data-surface='obsidian']_&]:group-hover:text-mint-glow",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed",
            isObsidian
              ? "text-[#CBD5DC]"
              : "text-av-secondary [[data-surface='obsidian']_&]:text-[#CBD5DC]",
          )}
        >
          {description}
        </p>
      </div>
      {children}
    </Card>
  );
}

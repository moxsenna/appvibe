import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
  variant?: "light" | "obsidian";
};

const paddingStyles = {
  sm: "p-5",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  hover = false,
  padding = "md",
  variant = "light",
}: CardProps) {
  const isObsidian = variant === "obsidian";

  return (
    <div
      className={cn(
        "rounded-md border transition-all duration-300 ease-out",
        isObsidian
          ? "border-mint-glow/15 bg-petrol-deep/75 text-[#F1F9F7]"
          : "border-av-border bg-av-surface",
        paddingStyles[padding],
        hover &&
          (isObsidian
            ? "hover:-translate-y-0.5 hover:border-mint-glow/40 hover:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.65),0_0_24px_-12px_rgba(186,246,232,0.25)] motion-reduce:hover:translate-y-0"
            : "hover:-translate-y-0.5 hover:border-petrol/45 hover:shadow-[0_14px_34px_-16px_rgba(16,43,46,0.2),0_0_0_1px_rgba(26,112,101,0.08)] motion-reduce:hover:translate-y-0"),
        !isObsidian &&
          "[[data-surface='obsidian']_&]:border-mint-glow/15 [[data-surface='obsidian']_&]:bg-petrol-deep/75 [[data-surface='obsidian']_&]:text-[#F1F9F7]",
        hover &&
          !isObsidian &&
          "[[data-surface='obsidian']_&]:hover:border-mint-glow/40 [[data-surface='obsidian']_&]:hover:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.65)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

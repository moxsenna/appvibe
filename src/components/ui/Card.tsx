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
      data-surface={isObsidian ? "obsidian" : undefined}
      className={cn(
        "rounded-md border transition-all duration-300 ease-out",
        isObsidian
          ? "border-mint-rim/20 bg-petrol-deep/85 text-[#F6F7F8]"
          : "border-av-border bg-av-surface text-av-ink",
        paddingStyles[padding],
        hover &&
          (isObsidian
            ? "hover:-translate-y-0.5 hover:border-mint-glow/45 hover:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.65),0_0_24px_-12px_rgba(147,196,205,0.22)] motion-reduce:hover:translate-y-0"
            : "hover:-translate-y-0.5 hover:border-petrol/45 hover:shadow-[0_14px_34px_-16px_rgba(31,63,71,0.18),0_0_0_1px_rgba(47,95,104,0.1)] motion-reduce:hover:translate-y-0"),
        !isObsidian &&
          "[[data-surface='obsidian']_&]:border-mint-rim/20 [[data-surface='obsidian']_&]:bg-petrol-deep/85 [[data-surface='obsidian']_&]:text-[#F6F7F8]",
        hover &&
          !isObsidian &&
          "[[data-surface='obsidian']_&]:hover:border-mint-glow/45 [[data-surface='obsidian']_&]:hover:shadow-[0_18px_38px_-16px_rgba(0,0,0,0.65)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

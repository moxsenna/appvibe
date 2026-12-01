import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "dark" | "outline" | "mint";
type ButtonSize = "sm" | "md" | "lg" | "xl";
type ButtonSurface = "light" | "dark";

type SharedProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  className?: string;
};

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    viewTransition?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const lightVariantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-av-ink text-[#F6F7F8] shadow-[0_1px_2px_rgba(13,17,22,0.14)] hover:bg-petrol hover:shadow-[0_12px_26px_-12px_rgba(31,63,71,0.55)]",
  secondary:
    "border border-av-border bg-av-surface text-av-ink hover:border-petrol hover:bg-editorial-paper/65",
  ghost: "text-av-secondary hover:bg-av-border-soft hover:text-av-ink",
  dark: "border border-mint-rim/25 bg-obsidian text-[#F6F7F8] hover:border-mint-glow/45 hover:bg-petrol",
  outline:
    "border border-teal-ink/75 bg-transparent text-teal-ink hover:bg-teal-ink/10",
  mint: "bg-mint-glow text-obsidian shadow-[0_0_24px_-8px_rgba(147,196,205,0.45)] hover:bg-[#B8DDE4]",
};

const darkVariantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-mint-glow text-obsidian shadow-[0_0_26px_-8px_rgba(147,196,205,0.45)] hover:bg-[#B8DDE4] hover:shadow-[0_0_32px_-6px_rgba(147,196,205,0.65)]",
  secondary:
    "border border-mint-rim/35 bg-white/[0.05] text-[#F6F7F8] backdrop-blur-sm hover:border-mint-glow/70 hover:bg-white/[0.11]",
  ghost: "text-[#CBD5DC] hover:bg-white/10 hover:text-[#F6F7F8]",
  dark: "border border-mint-rim/25 bg-petrol-deep text-[#F6F7F8] hover:border-mint-glow/50 hover:bg-petrol",
  outline:
    "border border-mint-glow/60 bg-transparent text-mint-glow hover:bg-mint-glow/12",
  mint: "bg-mint-glow text-obsidian shadow-[0_0_26px_-8px_rgba(147,196,205,0.45)] hover:bg-[#B8DDE4]",
};

const obsidianDescendantStyles: Record<ButtonVariant, string> = {
  primary:
    "[[data-surface='obsidian']_&]:bg-mint-glow [[data-surface='obsidian']_&]:text-obsidian [[data-surface='obsidian']_&]:shadow-[0_0_26px_-8px_rgba(147,196,205,0.45)] [[data-surface='obsidian']_&]:hover:bg-[#B8DDE4] [[data-surface='obsidian']_&]:hover:shadow-[0_0_32px_-6px_rgba(147,196,205,0.65)] [[data-surface='obsidian']_[data-surface='light']_&]:bg-av-ink [[data-surface='obsidian']_[data-surface='light']_&]:text-[#F6F7F8] [[data-surface='obsidian']_[data-surface='light']_&]:shadow-[0_1px_2px_rgba(13,17,22,0.14)] [[data-surface='obsidian']_[data-surface='light']_&]:hover:bg-petrol",
  secondary:
    "[[data-surface='obsidian']_&]:border-mint-rim/35 [[data-surface='obsidian']_&]:bg-white/[0.05] [[data-surface='obsidian']_&]:text-[#F6F7F8] [[data-surface='obsidian']_&]:backdrop-blur-sm [[data-surface='obsidian']_&]:hover:border-mint-glow/70 [[data-surface='obsidian']_&]:hover:bg-white/[0.11] [[data-surface='obsidian']_[data-surface='light']_&]:border-av-border [[data-surface='obsidian']_[data-surface='light']_&]:bg-av-surface [[data-surface='obsidian']_[data-surface='light']_&]:text-av-ink [[data-surface='obsidian']_[data-surface='light']_&]:hover:border-petrol [[data-surface='obsidian']_[data-surface='light']_&]:hover:bg-editorial-paper/65",
  ghost:
    "[[data-surface='obsidian']_&]:text-[#CBD5DC] [[data-surface='obsidian']_&]:hover:bg-white/10 [[data-surface='obsidian']_&]:hover:text-[#F6F7F8] [[data-surface='obsidian']_[data-surface='light']_&]:text-av-secondary [[data-surface='obsidian']_[data-surface='light']_&]:hover:bg-av-border-soft [[data-surface='obsidian']_[data-surface='light']_&]:hover:text-av-ink",
  dark:
    "[[data-surface='obsidian']_&]:border-mint-rim/25 [[data-surface='obsidian']_&]:bg-petrol-deep [[data-surface='obsidian']_&]:text-[#F6F7F8] [[data-surface='obsidian']_&]:hover:border-mint-glow/50 [[data-surface='obsidian']_&]:hover:bg-petrol [[data-surface='obsidian']_[data-surface='light']_&]:border-mint-rim/25 [[data-surface='obsidian']_[data-surface='light']_&]:bg-obsidian [[data-surface='obsidian']_[data-surface='light']_&]:text-[#F6F7F8] [[data-surface='obsidian']_[data-surface='light']_&]:hover:bg-petrol",
  outline:
    "[[data-surface='obsidian']_&]:border-mint-glow/60 [[data-surface='obsidian']_&]:text-mint-glow [[data-surface='obsidian']_&]:hover:bg-mint-glow/12 [[data-surface='obsidian']_[data-surface='light']_&]:border-teal-ink/75 [[data-surface='obsidian']_[data-surface='light']_&]:text-teal-ink [[data-surface='obsidian']_[data-surface='light']_&]:hover:bg-teal-ink/10",
  mint: "",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm rounded",
  md: "h-11 px-5 text-sm rounded",
  lg: "h-12 px-6 text-base rounded-md",
  xl: "h-14 px-8 text-base rounded-md",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  surface,
  className,
  href,
  ...props
}: ButtonProps) {
  const surfaceClasses =
    surface === "dark"
      ? darkVariantStyles[variant]
      : surface === "light"
        ? lightVariantStyles[variant]
        : cn(lightVariantStyles[variant], obsidianDescendantStyles[variant]);

  const baseStyles = cn(
    "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-ink focus-visible:ring-offset-2",
    surface === "dark"
      ? "focus-visible:ring-mint-rim focus-visible:ring-offset-obsidian"
      : surface === "light"
        ? "focus-visible:ring-offset-white"
        : "[[data-surface='obsidian']_&]:focus-visible:ring-mint-rim [[data-surface='obsidian']_&]:focus-visible:ring-offset-obsidian [[data-surface='obsidian']_[data-surface='light']_&]:focus-visible:ring-teal-ink [[data-surface='obsidian']_[data-surface='light']_&]:focus-visible:ring-offset-white",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg.lucide-arrow-up-right]:transition-transform [&_svg.lucide-arrow-up-right]:duration-200",
    "hover:[&_svg.lucide-arrow-up-right]:translate-x-0.5 hover:[&_svg.lucide-arrow-up-right]:-translate-y-0.5",
    "motion-reduce:hover:[&_svg.lucide-arrow-up-right]:translate-x-0 motion-reduce:hover:[&_svg.lucide-arrow-up-right]:translate-y-0",
    "before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:w-1/2 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[320%] motion-reduce:before:hidden",
    sizeStyles[size],
    surfaceClasses,
    className,
  );

  if (href) {
    const { viewTransition, ...rest } = props as AnchorHTMLAttributes<HTMLAnchorElement> & {
      viewTransition?: boolean;
    };
    const isHash = href.startsWith("#");
    const isNativeProtocol =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("//") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isHash) {
      return (
        <a href={href} className={baseStyles} {...rest}>
          {children}
        </a>
      );
    }

    if (isNativeProtocol) {
      const isHttp = href.startsWith("http") || href.startsWith("//");
      return (
        <a
          href={href}
          className={baseStyles}
          rel={isHttp ? (rest.rel ?? "noopener noreferrer") : rest.rel}
          target={isHttp ? (rest.target ?? "_blank") : rest.target}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link to={href} viewTransition={viewTransition} className={baseStyles} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={baseStyles}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

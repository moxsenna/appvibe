import type { CSSProperties } from "react";

export type KlinikView =
  | "home"
  | "treatments"
  | "doctors"
  | "branches"
  | "articles"
  | "booking";

export const SERIF_STYLE: CSSProperties = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
};

export const SANS_STYLE: CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
};

export function BotanicalMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 24V11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 13C14 8.5 18 5 23 5C23 10.5 19.5 14 14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 16.5C14 12.5 10.2 9.5 5.5 9.5C5.5 14.5 9 17.5 14 17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="4.5" r="1.25" fill="#9B2C3B" />
    </svg>
  );
}

import type { CSSProperties } from "react";

/**
 * Shared typography and surface tokens for the GrahaNusa Properti & Karya
 * Architectural Monograph editorial system.
 */
export const PROPERTI_FONT_SERIF = "'Instrument Serif', Georgia, serif";
export const PROPERTI_FONT_SANS = "'Manrope', sans-serif";

export const serifHeadingStyle: CSSProperties = {
  fontFamily: PROPERTI_FONT_SERIF,
};

export const sansBodyStyle: CSSProperties = {
  fontFamily: PROPERTI_FONT_SANS,
};

export const PROPERTI_COLORS = {
  travertine: "#F5F2EC",
  white: "#FFFFFF",
  linen: "#EFECE4",
  ink: "#1C1917",
  inkSecondary: "#44403C",
  inkMuted: "#57534E",
  walnut: "#854D0E",
  terracotta: "#7C2D12",
  border: "#E5E0D5",
} as const;

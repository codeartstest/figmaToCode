/**
 * Nexus design-system tokens (Figma-faithful).
 *
 * Source of truth for every color / radius / spacing value used by components.
 * Hard-coded hex/px values are permitted HERE (and in palette/typography/
 * shadows) only — component code MUST consume these via the MUI theme so that
 * AC-03 ("grep for hard-coded hex/px outside theme returns 0 hits") holds.
 *
 * Values taken from requirement.md §2.1–2.4 (revised after the Figma diff;
 * Figma wins — slate scale + #3B82F6 accent, ExtraBold 800 type).
 */

/** Background surface tokens. */
export interface NexusBgTokens {
  /** Base page surface. */
  primary: string;
  /** Light-gray panels (inputs, toggle bg, stats). */
  subtle: string;
  /** Elevated surfaces (cards, popovers). */
  elevated: string;
}

/** Foreground text tokens. */
export interface NexusInkTokens {
  /** Headings / hero copy. */
  strong: string;
  /** Body text. */
  base: string;
  /** Secondary / muted text (WCAG AA in both themes). */
  muted: string;
}

/** Accent (brand blue) tokens. */
export interface NexusAccentTokens {
  /** CTA / focus ring / active nav. */
  primary: string;
  /** CTA hover. */
  hover: string;
  /** Icon-tile tinted background. */
  tint: string;
}

/** Border / divider tokens. */
export interface NexusBorderTokens {
  /** Card + divider borders (solid per Figma). */
  default: string;
}

/** Full custom palette namespace exposed as `theme.palette.nexus`. */
export interface NexusPalette {
  bg: NexusBgTokens;
  ink: NexusInkTokens;
  accent: NexusAccentTokens;
  border: NexusBorderTokens;
}

/** Radius scale (Figma adds 6 / 9 / 10 beyond the standard 8 / 12 / 16 / 20). */
export interface NexusRadius {
  sm: number;
  md: number;
  md2: number;
  lg: number;
  xl: number;
  pill: number;
}

export const FONT_FAMILY =
  '"Inter", "Geist", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const FONT_FAMILY_MONO = '"JetBrains Mono", "SF Mono", ui-monospace, monospace';

export const radius: NexusRadius = {
  sm: 6,
  md: 9,
  md2: 10,
  lg: 12,
  xl: 16,
  pill: 999,
};

/** Light-theme custom palette (requirement.md §2.1). */
export const lightNexus: NexusPalette = {
  bg: { primary: '#FFFFFF', subtle: '#F8FAFC', elevated: '#FFFFFF' },
  ink: { strong: '#0F172A', base: '#1E293B', muted: '#475569' },
  accent: { primary: '#3B82F6', hover: '#2563EB', tint: '#EFF6FF' },
  border: { default: '#E2E8F0' },
};

/** Dark-theme custom palette (requirement.md §2.2). */
export const darkNexus: NexusPalette = {
  bg: { primary: '#0F172A', subtle: '#1E293B', elevated: '#1E293B' },
  ink: { strong: '#F8FAFC', base: '#E2E8F0', muted: '#94A3B8' },
  accent: { primary: '#3B82F6', hover: '#2563EB', tint: 'rgba(59,130,246,0.12)' },
  border: { default: '#334155' },
};
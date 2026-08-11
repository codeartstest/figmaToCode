import type { TypographyVariantsOptions } from '@mui/material/styles';
import { FONT_FAMILY, FONT_FAMILY_MONO } from './tokens';

/**
 * Nexus typography scale (requirement.md §2.3 — Figma wins: ExtraBold 800
 * headings, several off-scale sizes preserved verbatim).
 *
 * Standard MUI variants are remapped to Figma sizes; the custom variants
 * (hero, priceDisplay, statValue, nameTitle, footerHeading, badgeText, code,
 * roleText, fieldLabel) are surfaced via the augmentation in augmentation.d.ts.
 */
export const typography: TypographyVariantsOptions = {
  fontFamily: FONT_FAMILY,
  // Headings — Figma uses ExtraBold 800 throughout.
  hero: { fontSize: 64, lineHeight: 1.1, fontWeight: 800 },
  h1: { fontSize: 52, lineHeight: 1.1, fontWeight: 800 },
  h2: { fontSize: 48, lineHeight: 1.15, fontWeight: 800 },
  h3: { fontSize: 36, lineHeight: 1.2, fontWeight: 800 },
  h4: { fontSize: 32, lineHeight: 1.2, fontWeight: 800 },
  h5: { fontSize: 28, lineHeight: 1.2, fontWeight: 800 },
  h6: { fontSize: 22, lineHeight: 1, fontWeight: 800 },
  // Body — Figma body.lg / body.base / body.sm.
  subtitle1: { fontSize: 18, lineHeight: 1.6, fontWeight: 400 }, // body.lg / lead
  body1: { fontSize: 16, lineHeight: 1.6, fontWeight: 400 }, // body.base
  body2: { fontSize: 14, lineHeight: 1.55, fontWeight: 400 }, // body.sm
  // Buttons / nav (Figma: 14/600, not uppercased).
  button: { fontSize: 14, fontWeight: 600, textTransform: 'none', lineHeight: 1.2 },
  caption: { fontSize: 14, lineHeight: 1.55, fontWeight: 400 },
  // Eyebrow — Figma: 14/600, no letter-spacing (spec's uppercase/tracking dropped).
  overline: { fontSize: 14, fontWeight: 600, lineHeight: 1.2, textTransform: 'none' },
  // Custom Figma tokens.
  priceDisplay: { fontSize: 40, lineHeight: 1.1, fontWeight: 800 },
  statValue: { fontSize: 40, lineHeight: 1.1, fontWeight: 800 },
  nameTitle: { fontSize: 18, lineHeight: 1.3, fontWeight: 700 },
  footerHeading: { fontSize: 14, lineHeight: 1.3, fontWeight: 700 },
  roleText: { fontSize: 13, lineHeight: 1.4, fontWeight: 400 },
  fieldLabel: { fontSize: 13, lineHeight: 1.4, fontWeight: 600 },
  badgeText: {
    fontSize: 11,
    lineHeight: 1.2,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  code: { fontFamily: FONT_FAMILY_MONO, fontSize: 14, lineHeight: 1.6, fontWeight: 500 },
};
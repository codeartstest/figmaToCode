/**
 * MUI theme module augmentations.
 *
 * Surfaces the custom Nexus palette namespace (`theme.palette.nexus.*`) and the
 * custom typography variants (`<Typography variant="hero">` etc.) so component
 * code stays type-safe with zero `any` (NFR-05) and consumes tokens only
 * (AC-03). The Figma radius scale is consumed as an imported constant from
 * tokens.ts (see primitives), which is equally token-sourced.
 */
import type { CSSProperties } from 'react';
import type { NexusPalette } from './tokens';

declare module '@mui/material/styles' {
  interface Palette {
    nexus: NexusPalette;
  }
  interface PaletteOptions {
    nexus?: NexusPalette;
  }

  interface TypographyVariants {
    hero: CSSProperties;
    priceDisplay: CSSProperties;
    statValue: CSSProperties;
    nameTitle: CSSProperties;
    footerHeading: CSSProperties;
    roleText: CSSProperties;
    fieldLabel: CSSProperties;
    badgeText: CSSProperties;
    code: CSSProperties;
  }

  interface TypographyVariantsOptions {
    hero?: CSSProperties;
    priceDisplay?: CSSProperties;
    statValue?: CSSProperties;
    nameTitle?: CSSProperties;
    footerHeading?: CSSProperties;
    roleText?: CSSProperties;
    fieldLabel?: CSSProperties;
    badgeText?: CSSProperties;
    code?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    hero: true;
    priceDisplay: true;
    statValue: true;
    nameTitle: true;
    footerHeading: true;
    roleText: true;
    fieldLabel: true;
    badgeText: true;
    code: true;
  }
}

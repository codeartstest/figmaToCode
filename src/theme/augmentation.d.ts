/**
 * MUI theme module augmentations.
 *
 * Surfaces the custom Nexus palette namespace (`theme.palette.nexus.*`), the
 * Figma radius scale (`theme.radius.*`), and the custom typography variants
 * (`<Typography variant="hero">` etc.) so component code stays type-safe with
 * zero `any` (NFR-05) and consumes tokens only (AC-03).
 */
import type { CSSProperties } from 'react';
import type { NexusPalette, NexusRadius } from './tokens';

declare module '@mui/material/styles' {
  interface Palette {
    nexus: NexusPalette;
  }
  interface PaletteOptions {
    nexus?: NexusPalette;
  }

  interface Theme {
    radius: NexusRadius;
  }
  interface ThemeOptions {
    radius?: NexusRadius;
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

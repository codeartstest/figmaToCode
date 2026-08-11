import type { PaletteOptions } from '@mui/material/styles';
import { darkNexus, lightNexus, radius } from './tokens';

/**
 * MUI palette mapping for the Nexus light + dark themes.
 *
 * Figma hex values live ONLY here and in tokens.ts (AC-03). Components read
 * `theme.palette.primary.main`, `theme.palette.text.secondary`, etc., plus the
 * `theme.palette.nexus` namespace for brand-specific tokens (accent.tint,
 * bg.subtle) that have no direct MUI counterpart.
 */

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: lightNexus.accent.primary,
    dark: lightNexus.accent.hover,
    light: lightNexus.accent.tint,
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: lightNexus.ink.base,
    contrastText: '#FFFFFF',
  },
  text: {
    primary: lightNexus.ink.strong,
    secondary: lightNexus.ink.muted,
    disabled: lightNexus.ink.muted,
  },
  background: {
    default: lightNexus.bg.primary,
    paper: lightNexus.bg.elevated,
  },
  divider: lightNexus.border.default,
  // Standard status colors (Figma has none; values sourced here inside the theme layer).
  error: { main: '#DC2626', contrastText: '#FFFFFF' },
  warning: { main: '#D97706', contrastText: '#FFFFFF' },
  success: { main: '#16A34A', contrastText: '#FFFFFF' },
  info: { main: '#0EA5E9', contrastText: '#FFFFFF' },
  nexus: lightNexus,
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: darkNexus.accent.primary,
    dark: darkNexus.accent.hover,
    light: darkNexus.accent.tint,
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: darkNexus.ink.base,
    contrastText: '#FFFFFF',
  },
  text: {
    primary: darkNexus.ink.strong,
    secondary: darkNexus.ink.muted,
    disabled: darkNexus.ink.muted,
  },
  background: {
    default: darkNexus.bg.primary,
    paper: darkNexus.bg.elevated,
  },
  divider: darkNexus.border.default,
  error: { main: '#F87171', contrastText: '#0F172A' },
  warning: { main: '#FBBF24', contrastText: '#0F172A' },
  success: { main: '#4ADE80', contrastText: '#0F172A' },
  info: { main: '#38BDF8', contrastText: '#0F172A' },
  nexus: darkNexus,
};

export { radius };
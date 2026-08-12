import type { Shadows } from '@mui/material/styles';
import type { ThemeMode } from '../data/theme';

/**
 * Nexus shadow scale (requirement.md §2.1/§2.2 — Figma wins: a single
 * soft elevation `0 4px 12px rgba(...)`, no layered elevations).
 *
 * Index 1 is the soft card shadow consumed by Card/PricingCard surfaces.
 * Index 2 is a slightly stronger elevation used by the highlighted "Popular
 * Choice" pricing tier (D13: popular card has an elevated shadow vs the
 * default card shadow). All other elevations are flat ('none') — Navbar/Footer
 * rely on borders, not shadows, per Figma.
 */
const SOFT_LIGHT = '0px 4px 12px rgba(15, 23, 42, 0.03)';
const SOFT_DARK = '0px 4px 12px rgba(0, 0, 0, 0.30)';
const ELEVATED_LIGHT = '0px 8px 24px rgba(15, 23, 42, 0.08)';
const ELEVATED_DARK = '0px 8px 24px rgba(0, 0, 0, 0.45)';

export function createShadows(mode: ThemeMode): Shadows {
  const soft = mode === 'light' ? SOFT_LIGHT : SOFT_DARK;
  const elevated = mode === 'light' ? ELEVATED_LIGHT : ELEVATED_DARK;
  const shadows: Shadows = [
    'none',
    soft,
    elevated,
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
  ];
  return shadows;
}

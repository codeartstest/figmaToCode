import type { Shadows } from '@mui/material/styles';
import type { ThemeMode } from '../data/theme';

/**
 * Nexus shadow scale (requirement.md §2.1/§2.2 — Figma wins: a single
 * soft elevation `0 4px 12px rgba(...)`, no layered elevations).
 *
 * Index 1 is the soft card shadow consumed by Card/PricingCard surfaces.
 * All other elevations are flat ('none') — Navbar/Footer rely on borders, not
 * shadows, per Figma.
 */
const SOFT_LIGHT = '0px 4px 12px rgba(15, 23, 42, 0.03)';
const SOFT_DARK = '0px 4px 12px rgba(0, 0, 0, 0.30)';

export function createShadows(mode: ThemeMode): Shadows {
  const soft = mode === 'light' ? SOFT_LIGHT : SOFT_DARK;
  const shadows: Shadows = [
    'none',
    soft,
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
    'none',
  ];
  return shadows;
}
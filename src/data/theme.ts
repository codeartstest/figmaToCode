/**
 * Theme runtime configuration (per requirement.md §7 + §2.6).
 *
 * The persisted-mode key and the system-preference media query live here so
 * both the data layer (mock config) and the theme layer (ThemeProvider) share
 * a single source of truth. No component reads localStorage directly except
 * via the ThemeProvider / ThemeToggle.
 */
export type ThemeMode = 'light' | 'dark';

/** localStorage key for the persisted light/dark choice (FR-11, AC-06). */
export const THEME_STORAGE_KEY = 'nexus-theme';

/** Media query honored on first visit when no persisted choice exists. */
export const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';
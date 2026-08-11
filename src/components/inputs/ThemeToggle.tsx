import { useColorMode } from '../../theme/colorMode';
import { IconButton } from '../primitives/IconButton';
import { SunIcon, MoonIcon } from '../icons/icons';

/**
 * Nexus ThemeToggle — sun/moon icon button that flips light/dark mode via the
 * color-mode context (`useColorMode`). The provider (ThemeProvider) handles
 * persistence to `localStorage("nexus-theme")` and first-visit
 * `prefers-color-scheme` honoring (FR-11, AC-06).
 *
 * Accessibility (NFR-03d, S-11b):
 *  - `aria-label="Toggle dark mode"` (icon-only button must be labeled).
 *  - `aria-pressed` reflects whether dark mode is active.
 *  - Sun icon shown in light mode; moon icon in dark mode (matches Figma labels).
 */
export function ThemeToggle() {
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === 'dark';
  return (
    <IconButton
      onClick={toggleMode}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <MoonIcon /> : <SunIcon />}
    </IconButton>
  );
}
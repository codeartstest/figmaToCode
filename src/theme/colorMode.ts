import { createContext, useContext } from 'react';
import type { ThemeMode } from '../data/theme';

/** API exposed by the Nexus color-mode context. */
export interface ColorModeContextValue {
  /** Current theme mode. */
  mode: ThemeMode;
  /** Flip light <-> dark and persist the choice (localStorage("nexus-theme")). */
  toggleMode: () => void;
  /** Explicitly set the mode and persist it. */
  setMode: (mode: ThemeMode) => void;
}

/**
 * Context carrying the active theme mode + mutators. Consumed via
 * {@link useColorMode}; provided by `ThemeProvider` in ThemeProvider.tsx.
 *
 * Extracted into its own module so the provider file exports only a component
 * (keeps React Fast Refresh happy and lint warning-free).
 */
export const ColorModeContext = createContext<ColorModeContextValue>({
  mode: 'light',
  toggleMode: () => undefined,
  setMode: () => undefined,
});

/** Read/toggle the active theme mode from anywhere in the tree. */
export function useColorMode(): ColorModeContextValue {
  return useContext(ColorModeContext);
}
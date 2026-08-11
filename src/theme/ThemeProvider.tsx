import { useCallback, useMemo, useState, type ReactNode } from 'react';
import {
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
  createTheme,
  type Theme,
} from '@mui/material';
import { darkPalette, lightPalette, radius } from './palette';
import { typography } from './typography';
import { createShadows } from './shadows';
import { darkNexus, lightNexus } from './tokens';
import {
  PREFERS_DARK_QUERY,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from '../data/theme';
import { ColorModeContext, type ColorModeContextValue } from './colorMode';


/**
 * Resolve the initial theme mode.
 *
 * Priority (FR-11b / AC-06):
 *   1. Persisted choice in localStorage("nexus-theme").
 *   2. System preference via `prefers-color-scheme: dark`.
 *   3. Default to "light".
 *
 * SSR is out of scope (Vite SPA); guards protect the test (jsdom) environment
 * where `window` may be absent.
 */
function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // localStorage may be disabled (privacy mode) — fall through to media query.
  }
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia(PREFERS_DARK_QUERY).matches
  ) {
    return 'dark';
  }
  return 'light';
}

function buildTheme(mode: ThemeMode): Theme {
  const nexus = mode === 'light' ? lightNexus : darkNexus;
  return createTheme({
    palette: mode === 'light' ? lightPalette : darkPalette,
    typography,
    shadows: createShadows(mode),
    shape: { borderRadius: radius.lg },
    radius,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': { colorScheme: mode },
          body: {
            margin: 0,
            fontFamily: typography.fontFamily,
            backgroundColor: nexus.bg.primary,
            color: nexus.ink.base,
          },
          // 2px accent focus ring on all interactive elements (NFR-03b / AC-05).
          'a:focus-visible, button:focus-visible, [role="button"]:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible, [tabindex]:focus-visible':
            {
              outline: `2px solid ${nexus.accent.primary}`,
              outlineOffset: 2,
            },
          // prefers-reduced-motion: every animation degrades to instant (NFR-03c).
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animationDuration: '0.001ms !important',
              animationIterationCount: 1,
              transitionDuration: '0.001ms !important',
              scrollBehavior: 'auto !important',
            },
          },
        },
      },
    },
  });
}

export interface ThemeProviderProps {
  children: ReactNode;
  /** Override the initial mode (used by tests); defaults to resolved mode. */
  defaultMode?: ThemeMode;
}

export function ThemeProvider({ children, defaultMode }: ThemeProviderProps) {
  const [mode, setModeState] = useState<ThemeMode>(() => defaultMode ?? getInitialMode());

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Persistence is best-effort; toggle still works in-memory.
    }
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((current) => {
      const next: ThemeMode = current === 'light' ? 'dark' : 'light';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // no-op
      }
      return next;
    });
  }, []);

  const theme = useMemo(() => buildTheme(mode), [mode]);

  const value = useMemo<ColorModeContextValue>(
    () => ({ mode, toggleMode, setMode }),
    [mode, toggleMode, setMode],
  );

  return (
    <ColorModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
}

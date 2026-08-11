import { type ReactElement, type ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { ThemeProvider } from '../theme/ThemeProvider';
import type { ThemeMode } from '../data/theme';

/**
 * Render a component inside the Nexus ThemeProvider with a specified mode.
 * Used by all component tests so styled() components resolve theme tokens.
 */
export function renderWithTheme(
  ui: ReactElement,
  mode: ThemeMode = 'light',
  options?: RenderOptions,
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return <ThemeProvider defaultMode={mode}>{children}</ThemeProvider>;
  }
  return render(ui, { wrapper: Wrapper, ...options });
}
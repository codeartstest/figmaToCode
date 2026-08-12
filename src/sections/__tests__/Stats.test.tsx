import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, screen } from '@testing-library/react';
import { Stats } from '../Stats';
import { renderWithTheme } from '../../test/test-utils';

/**
 * Stats section tests (T5.2 #260 / FR-07 / AC-07).
 *
 * The count-up animation uses requestAnimationFrame + Date.now, so we use fake
 * timers to drive it deterministically. The key a11y assertion is that
 * `prefers-reduced-motion: reduce` renders the final values instantly (AC-07).
 *
 * `beforeEach` re-establishes the matchMedia mock because `vi.restoreAllMocks()`
 * in `afterEach` clears the implementation set in test/setup.ts, which would
 * otherwise make `window.matchMedia(query)` return `undefined` for tests that
 * run after a test that installed its own matchMedia spy.
 */
function mockMatchMedia(matches: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('Stats (T5.2 #260)', () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders all 4 stat labels', () => {
    vi.useFakeTimers();
    renderWithTheme(<Stats />);
    expect(screen.getByText('Founded')).toBeInTheDocument();
    expect(screen.getByText('Customers')).toBeInTheDocument();
    expect(screen.getByText('Team members')).toBeInTheDocument();
    expect(screen.getByText('Uptime SLA')).toBeInTheDocument();
  });

  it('shows final values immediately when prefers-reduced-motion: reduce (AC-07)', () => {
    vi.useFakeTimers();
    mockMatchMedia(true);
    renderWithTheme(<Stats />);
    expect(screen.getByText('2020')).toBeInTheDocument();
    expect(screen.getByText('200+')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('99%')).toBeInTheDocument();
  });

  it('animates from 0 to target values on in-view (FR-07)', async () => {
    vi.useFakeTimers();
    renderWithTheme(<Stats />);
    // Drive the rAF-based count-up past its 1500ms duration.
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('2020')).toBeInTheDocument();
    expect(screen.getByText('200+')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('99%')).toBeInTheDocument();
  });
});
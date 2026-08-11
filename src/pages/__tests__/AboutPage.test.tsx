import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { screen } from '@testing-library/react';
import AboutPage from '../AboutPage';
import { renderWithTheme } from '../../test/test-utils';

/**
 * AboutPage integration tests (T5.4 #262 / FR-06 / AC-01).
 *
 * Verifies the Philosophy -> Stats -> Team composition. Fake timers keep the
 * Stats count-up rAF deterministic (we assert labels, not animated values).
 */
describe('AboutPage (T5.4 #262)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the Philosophy heading', () => {
    renderWithTheme(<AboutPage />);
    expect(
      screen.getByRole('heading', { name: 'Built by engineers, for engineers' }),
    ).toBeInTheDocument();
  });

  it('renders the Team heading', () => {
    renderWithTheme(<AboutPage />);
    expect(
      screen.getByRole('heading', { name: 'Meet our small, focused team' }),
    ).toBeInTheDocument();
  });

  it('renders all 4 stat labels from the Stats row', () => {
    renderWithTheme(<AboutPage />);
    expect(screen.getByText('Founded')).toBeInTheDocument();
    expect(screen.getByText('Customers')).toBeInTheDocument();
    expect(screen.getByText('Team members')).toBeInTheDocument();
    expect(screen.getByText('Uptime SLA')).toBeInTheDocument();
  });

  it('renders all 4 team member names from the Team grid', () => {
    renderWithTheme(<AboutPage />);
    expect(screen.getByText('Marcus Chen')).toBeInTheDocument();
    expect(screen.getByText('Zarah Vance')).toBeInTheDocument();
    expect(screen.getByText("Liam O'Connor")).toBeInTheDocument();
    expect(screen.getByText('Devon Brooks')).toBeInTheDocument();
  });
});
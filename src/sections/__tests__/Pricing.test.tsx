import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import { Pricing } from '../Pricing';
import { renderWithTheme } from '../../test/test-utils';

/**
 * Pricing section integration tests (T4.1 #257 / T4.2 #258).
 *
 * Verifies the user-visible behavior required by FR-05 / D13:
 *  - 3 tier cards render (Free / Pro / Team).
 *  - The middle tier shows the "Popular Choice" badge.
 *  - The SegmentedToggle switches displayed prices between monthly and annual.
 *  - No "Save 20%" badge is rendered (D13 negative assertion).
 *
 * No `any` (NFR-05). Theme is provided via `renderWithTheme`.
 */

describe('Pricing section', () => {
  it('renders the section heading + 3 tier names', () => {
    const { getByText } = renderWithTheme(<Pricing />);
    expect(getByText('Simple, transparent pricing')).toBeInTheDocument();
    expect(getByText('Free')).toBeInTheDocument();
    expect(getByText('Pro')).toBeInTheDocument();
    expect(getByText('Team')).toBeInTheDocument();
  });

  it('renders the Popular Choice badge on the middle tier', () => {
    const { getByText } = renderWithTheme(<Pricing />);
    expect(getByText('Popular Choice')).toBeInTheDocument();
  });

  it('does NOT render a "Save 20%" badge (D13 negative assertion)', () => {
    const { queryByText } = renderWithTheme(<Pricing />);
    expect(queryByText(/save 20%/i)).not.toBeInTheDocument();
  });

  it('shows monthly prices by default', () => {
    const { getByText } = renderWithTheme(<Pricing />);
    // Pro monthly = $29; Team monthly = $79.
    expect(getByText('$29')).toBeInTheDocument();
    expect(getByText('$79')).toBeInTheDocument();
  });

  it('switches to annual prices when the Annual segment is clicked', async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = renderWithTheme(<Pricing />);
    await user.click(getByText('Annual'));
    // Pro annual = $290; Team annual = $790.
    expect(getByText('$290')).toBeInTheDocument();
    expect(getByText('$790')).toBeInTheDocument();
    // Monthly prices no longer present.
    expect(queryByText('$29')).not.toBeInTheDocument();
    expect(queryByText('$79')).not.toBeInTheDocument();
  });

  it('switches back to monthly when Monthly is clicked after Annual', async () => {
    const user = userEvent.setup();
    const { getByText } = renderWithTheme(<Pricing />);
    await user.click(getByText('Annual'));
    expect(getByText('$290')).toBeInTheDocument();
    await user.click(getByText('Monthly'));
    expect(getByText('$29')).toBeInTheDocument();
  });

  it('renders the billing period radiogroup with an accessible label', () => {
    const { getByRole } = renderWithTheme(<Pricing />);
    expect(getByRole('radiogroup', { name: 'Billing period' })).toBeInTheDocument();
  });

  it('renders all 3 CTA buttons', () => {
    const { getAllByRole } = renderWithTheme(<Pricing />);
    const ctaButtons = getAllByRole('button').filter((b) =>
      ['Get started', 'Start free trial', 'Contact sales'].includes(b.textContent ?? ''),
    );
    expect(ctaButtons).toHaveLength(3);
  });

  it('renders in dark theme without crashing', () => {
    const { getByText } = renderWithTheme(<Pricing />, 'dark');
    expect(getByText('Simple, transparent pricing')).toBeInTheDocument();
    expect(getByText('Popular Choice')).toBeInTheDocument();
  });
});
import { describe, it, expect } from 'vitest';
import { PricingCard } from '../PricingCard';
import { renderWithTheme } from '../../../test/test-utils';
import type { PricingTier } from '../../../data/pricing';

/**
 * PricingCard unit tests (T4.1 #257).
 *
 * Behavior-focused (per self-test rules): verifies what the user sees — tier
 * name, price, feature rows, popular badge — not internal styled() details.
 * Mock data is typed via `PricingTier` (no `any`).
 */

const freeTier: PricingTier = {
  id: 'free',
  name: 'Free',
  monthlyPrice: 0,
  annualPrice: 0,
  description: 'For individuals.',
  features: [
    { label: 'Up to 3 projects', included: true },
    { label: 'Team collaboration', included: false },
  ],
  cta: { label: 'Get started', href: '/contact' },
  popular: false,
};

const proTier: PricingTier = {
  id: 'pro',
  name: 'Pro',
  monthlyPrice: 29,
  annualPrice: 290,
  description: 'For small teams.',
  features: [
    { label: 'Up to 3 projects', included: true },
    { label: 'Team collaboration', included: true },
  ],
  cta: { label: 'Start free trial', href: '/contact' },
  popular: true,
  badge: 'Popular Choice',
};

describe('PricingCard', () => {
  it('renders the tier name', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={freeTier} billing="monthly" />);
    expect(getByText('Free')).toBeInTheDocument();
  });

  it('renders the monthly price with /mo suffix', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={proTier} billing="monthly" />);
    expect(getByText('$29')).toBeInTheDocument();
    expect(getByText('/mo')).toBeInTheDocument();
  });

  it('renders the annual price with /yr suffix', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={proTier} billing="annual" />);
    expect(getByText('$290')).toBeInTheDocument();
    expect(getByText('/yr')).toBeInTheDocument();
  });

  it('renders the CTA label', () => {
    const { getByRole } = renderWithTheme(<PricingCard tier={proTier} billing="monthly" />);
    expect(getByRole('button', { name: 'Start free trial' })).toBeInTheDocument();
  });

  it('renders the Popular Choice badge on the popular tier', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={proTier} billing="monthly" />);
    expect(getByText('Popular Choice')).toBeInTheDocument();
  });

  it('does NOT render a badge on a non-popular tier', () => {
    const { queryByText } = renderWithTheme(<PricingCard tier={freeTier} billing="monthly" />);
    expect(queryByText('Popular Choice')).not.toBeInTheDocument();
  });

  it('renders all feature labels', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={freeTier} billing="monthly" />);
    expect(getByText('Up to 3 projects')).toBeInTheDocument();
    expect(getByText('Team collaboration')).toBeInTheDocument();
  });

  it('renders the description', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={proTier} billing="monthly" />);
    expect(getByText('For small teams.')).toBeInTheDocument();
  });

  it('renders in dark theme without crashing', () => {
    const { getByText } = renderWithTheme(<PricingCard tier={proTier} billing="annual" />, 'dark');
    expect(getByText('Pro')).toBeInTheDocument();
    expect(getByText('$290')).toBeInTheDocument();
  });
});
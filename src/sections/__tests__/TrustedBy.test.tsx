import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithTheme } from '../../test/test-utils';
import { TrustedBy } from '../TrustedBy';

/**
 * TrustedBy section tests (T3.2 #254 / FR-03 / S-03).
 *
 * Verifies the "Trusted by" eyebrow and all 6 logo wordmarks render in a static
 * row (no marquee). TrustedBy uses no router hooks, so no Router wrapper needed.
 */

const EXPECTED_LOGOS = ['Vercel', 'Stripe', 'Figma', 'Linear', 'Supabase', 'Datadog'];

describe('TrustedBy (T3.2 #254)', () => {
  it('renders the "Trusted by" eyebrow', () => {
    renderWithTheme(<TrustedBy />);
    expect(screen.getByText('Trusted by')).toBeInTheDocument();
  });

  it('renders all 6 logo wordmarks', () => {
    renderWithTheme(<TrustedBy />);
    EXPECTED_LOGOS.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });

  it('renders exactly 6 wordmarks (no marquee duplication)', () => {
    renderWithTheme(<TrustedBy />);
    // Each name should appear exactly once (static row, no auto-scroll clone).
    EXPECTED_LOGOS.forEach((name) => {
      expect(screen.getAllByText(name)).toHaveLength(1);
    });
  });
});
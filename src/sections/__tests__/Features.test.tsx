import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithTheme } from '../../test/test-utils';
import { Features } from '../Features';

/**
 * Features section tests (T3.3 #255 / FR-04 / S-04).
 *
 * Verifies the section heading, the 3 feature card titles + descriptions, and
 * that each card renders an inline feature icon (svg). Hover-lift and modal
 * absence are covered by the FeatureCard contract (no modal wired here).
 */

describe('Features (T3.3 #255)', () => {
  it('renders the section heading with eyebrow + title', () => {
    renderWithTheme(<Features />);
    expect(
      screen.getByRole('heading', { level: 2, name: /Everything you need, in one platform/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('Features')).toBeInTheDocument();
  });

  it('renders the 3 feature card titles (h3)', () => {
    renderWithTheme(<Features />);
    const titles = ['Real-time analytics', 'Enterprise-grade security', 'Connected workflows'];
    titles.forEach((title) => {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    });
  });

  it('renders the 3 feature descriptions', () => {
    renderWithTheme(<Features />);
    expect(screen.getByText(/Track growth metrics/)).toBeInTheDocument();
    expect(screen.getByText(/SOC 2 Type II/)).toBeInTheDocument();
    expect(screen.getByText(/Sync with the 30\+ tools/)).toBeInTheDocument();
  });

  it('renders exactly 3 feature icons (one svg per IconTile)', () => {
    const { container } = renderWithTheme(<Features />);
    expect(container.querySelectorAll('svg')).toHaveLength(3);
  });

  it('renders no modal/dialog element', () => {
    const { container } = renderWithTheme(<Features />);
    expect(container.querySelector('[role="dialog"]')).toBeNull();
  });
});
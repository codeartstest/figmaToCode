import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { Philosophy } from '../Philosophy';
import { renderWithTheme } from '../../test/test-utils';

describe('Philosophy (T5.1 #259)', () => {
  it('renders the "Our Philosophy" eyebrow', () => {
    renderWithTheme(<Philosophy />);
    expect(screen.getByText('Our Philosophy')).toBeInTheDocument();
  });

  it('renders the H2 title "Built by engineers, for engineers"', () => {
    renderWithTheme(<Philosophy />);
    expect(
      screen.getByRole('heading', { name: 'Built by engineers, for engineers' }),
    ).toBeInTheDocument();
  });

  it('renders the lead paragraph', () => {
    renderWithTheme(<Philosophy />);
    expect(screen.getByText(/We started Nexus because the tools we relied on/)).toBeInTheDocument();
  });

  it('renders the supporting body copy', () => {
    renderWithTheme(<Philosophy />);
    expect(screen.getByText(/No bloat, no dark patterns/)).toBeInTheDocument();
  });
});
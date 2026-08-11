import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { Team } from '../Team';
import { renderWithTheme } from '../../test/test-utils';

describe('Team (T5.3 #261)', () => {
  it('renders the section heading "Meet our small, focused team"', () => {
    renderWithTheme(<Team />);
    expect(
      screen.getByRole('heading', { name: 'Meet our small, focused team' }),
    ).toBeInTheDocument();
  });

  it('renders all 4 team member names', () => {
    renderWithTheme(<Team />);
    expect(screen.getByText('Marcus Chen')).toBeInTheDocument();
    expect(screen.getByText('Zarah Vance')).toBeInTheDocument();
    expect(screen.getByText("Liam O'Connor")).toBeInTheDocument();
    expect(screen.getByText('Devon Brooks')).toBeInTheDocument();
  });

  it('renders all 4 roles', () => {
    renderWithTheme(<Team />);
    expect(screen.getByText('Co-founder & CEO')).toBeInTheDocument();
    expect(screen.getByText('Co-founder & CTO')).toBeInTheDocument();
    expect(screen.getByText('Lead Engineer')).toBeInTheDocument();
    expect(screen.getByText('Head of Design')).toBeInTheDocument();
  });

  it('renders 4 avatars with accessible alt text (name)', () => {
    renderWithTheme(<Team />);
    const avatars = screen.getAllByRole('img');
    expect(avatars).toHaveLength(4);
    expect(avatars[0]).toHaveAttribute('alt', 'Marcus Chen');
    expect(avatars[1]).toHaveAttribute('alt', 'Zarah Vance');
    expect(avatars[2]).toHaveAttribute('alt', "Liam O'Connor");
    expect(avatars[3]).toHaveAttribute('alt', 'Devon Brooks');
  });

  it('does not render social icon links (D17 — no socials/badges)', () => {
    renderWithTheme(<Team />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
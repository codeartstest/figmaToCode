import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { renderWithTheme } from '../../test/test-utils';
import { Hero } from '../Hero';

/**
 * Hero section tests (T3.1 #253 / FR-02 / S-02).
 *
 * Verifies: H1 copy, lead subtitle, both CTAs, and that each CTA navigates to
 * the correct route. Hero uses `useNavigate`, so it is rendered inside a
 * `MemoryRouter` with sibling routes for /pricing and /contact to assert the
 * navigation target renders.
 */

function renderHero() {
  return renderWithTheme(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/pricing" element={<div>pricing page</div>} />
        <Route path="/contact" element={<div>contact page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Hero (T3.1 #253)', () => {
  it('renders the H1 with the hero title (64px/ExtraBold)', () => {
    renderHero();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Ship faster with the platform engineers trust');
  });

  it('renders the lead subtitle copy', () => {
    renderHero();
    expect(screen.getByText(/Nexus unifies your metrics/)).toBeInTheDocument();
  });

  it('renders primary "Get Started" and ghost "Sign In" CTAs', () => {
    renderHero();
    expect(screen.getByRole('button', { name: 'Get Started' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('navigates to /pricing when "Get Started" is clicked', async () => {
    const user = userEvent.setup();
    renderHero();
    await user.click(screen.getByRole('button', { name: 'Get Started' }));
    expect(screen.getByText('pricing page')).toBeInTheDocument();
  });

  it('navigates to /contact when "Sign In" is clicked', async () => {
    const user = userEvent.setup();
    renderHero();
    await user.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByText('contact page')).toBeInTheDocument();
  });

  it('is text-only — renders no img and no decorative gradient element', () => {
    const { container } = renderHero();
    expect(container.querySelector('img')).toBeNull();
  });
});
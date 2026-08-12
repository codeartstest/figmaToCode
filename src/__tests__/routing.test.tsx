import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '../theme/ThemeProvider';
import { routes } from '../routes';
import { THEME_STORAGE_KEY } from '../data/theme';

/**
 * Integration tests for Issue 2 — routing + theme (T2.3 #252).
 *
 * Covers:
 *  (a) each route renders the correct page stub,
 *  (b) the Navbar active link carries `aria-current="page"` per route,
 *  (c) toggling theme flips MUI palette mode + persists to localStorage,
 *  (d) an unknown route renders NotFoundPage.
 *
 * Uses `createMemoryRouter` with the SAME `routes` table as production so the
 * assertions exercise the real route configuration (single source of truth in
 * `src/routes.tsx`). Nav-link queries are scoped to the `<nav>` region because
 * the Footer also renders links with the same labels (e.g. "Pricing").
 */

/** Render the app at a given initial path with the Nexus ThemeProvider. */
function renderApp(initialPath: string) {
  const router = createMemoryRouter(routes, { initialEntries: [initialPath] });
  return render(
    <ThemeProvider defaultMode="light">
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
}

/** The four marketing nav links rendered by Navbar. */
const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
] as const;

/** Get a nav link scoped to the Navbar <nav> region (avoids Footer collisions).
 *
 * Uses the first `<nav>` (the PageShell Navbar, rendered before page content).
 * The /dev/catalog page renders an additional Navbar demo inside its content
 * (Issue 7), so there may be multiple `<nav>` elements on that route — the
 * PageShell one is always first.
 */
function getNavLink(label: string): HTMLElement {
  const navs = screen.getAllByRole('navigation');
  return within(navs[0]).getByRole('link', { name: label });
}

describe('Routing — each route renders the correct page stub (T2.3a)', () => {
  it('renders HomePage at "/"', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: 'Nexus — Home' })).toBeInTheDocument();
  });

  it('renders PricingPage at "/pricing"', () => {
    renderApp('/pricing');
    expect(
      screen.getByRole('heading', { name: 'Simple, flexible pricing' }),
    ).toBeInTheDocument();
  });

  it('renders AboutPage at "/about"', () => {
    renderApp('/about');
    expect(
      screen.getByRole('heading', { name: 'Built by engineers, for engineers' }),
    ).toBeInTheDocument();
  });

  it('renders ContactPage at "/contact"', () => {
    renderApp('/contact');
    expect(screen.getByRole('heading', { name: 'Get in touch' })).toBeInTheDocument();
  });

  it('renders CatalogPage at "/dev/catalog"', () => {
    renderApp('/dev/catalog');
    expect(
      screen.getByRole('heading', { name: 'Component Catalog' }),
    ).toBeInTheDocument();
  });
});

describe('Navbar — active link has aria-current="page" (T2.3b / FR-01b)', () => {
  it.each(NAV_LINKS)(
    'marks "$label" active at "$path"',
    ({ label, path }) => {
      renderApp(path);
      expect(getNavLink(label)).toHaveAttribute('aria-current', 'page');
    },
  );

  it('marks no nav link active when on /dev/catalog', () => {
    renderApp('/dev/catalog');
    // None of the four marketing links should be the active page.
    NAV_LINKS.forEach(({ label }) => {
      expect(getNavLink(label)).not.toHaveAttribute('aria-current', 'page');
    });
  });
});

describe('Theme toggle — flips mode + persists (T2.3c / FR-11)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts in light mode (aria-pressed=false)', () => {
    renderApp('/');
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('toggles to dark mode and writes localStorage("nexus-theme")="dark"', async () => {
    const user = userEvent.setup();
    renderApp('/');
    const toggle = screen.getByRole('button', { name: 'Toggle dark mode' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('toggles back to light mode and writes localStorage("nexus-theme")="light"', async () => {
    const user = userEvent.setup();
    renderApp('/');
    const toggle = screen.getByRole('button', { name: 'Toggle dark mode' });
    await user.click(toggle); // -> dark
    await user.click(toggle); // -> light
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('theme mode persists across route navigation (provider stays mounted)', async () => {
    const user = userEvent.setup();
    renderApp('/');
    // Toggle to dark on Home.
    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }));
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    // Navigate to /pricing via the Navbar link (client-side, no provider remount).
    await user.click(getNavLink('Pricing'));
    // Theme toggle should still reflect dark mode on the new route.
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});

describe('Unknown route — renders NotFoundPage (T2.3d)', () => {
  it('renders the 404 page for a non-existent path', () => {
    renderApp('/this-route-does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText(/Status code: 404/)).toBeInTheDocument();
  });

  it('renders the 404 page for a deep unknown path', () => {
    renderApp('/foo/bar/baz');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('404 page offers a Back to Home button', () => {
    renderApp('/nope');
    expect(
      screen.getByRole('button', { name: 'Back to Home' }),
    ).toBeInTheDocument();
  });
});

describe('PageShell — Navbar + Footer present on every route (FR-01 / FR-10)', () => {
  it.each(['/', '/pricing', '/about', '/contact', '/dev/catalog'])(
    'renders Navbar + Footer at "%s"',
    (path) => {
      const { container } = renderApp(path);
      // Navbar is a <nav>; Footer is a <footer>.
      expect(container.querySelector('nav')).not.toBeNull();
      expect(container.querySelector('footer')).not.toBeNull();
    },
  );

  it('renders the Nexus logo wordmark in the navbar', () => {
    renderApp('/about');
    const nav = screen.getByRole('navigation');
    expect(within(nav).getByText('Nexus')).toBeInTheDocument();
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../theme/ThemeProvider';
import CatalogPage from '../CatalogPage';

/**
 * CatalogPage tests (T7.1 #265 / AC-02).
 *
 * Verifies that the /dev/catalog page renders every component from the §2.5
 * inventory with at least one labeled demo cell, in both light and dark themes.
 * The Demo cells are labeled with the component name (uppercase), so we assert
 * each expected label is present.
 *
 * The page is rendered inside a MemoryRouter because Navbar/Footer use
 * useLocation/useLink from react-router.
 */

function renderCatalog() {
  return render(
    <ThemeProvider defaultMode="light">
      <MemoryRouter initialEntries={['/dev/catalog']}>
        <CatalogPage />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

/** Every component label that must appear on the catalog page (§2.5 inventory). */
const EXPECTED_COMPONENT_LABELS = [
  // Primitives (13)
  'Button',
  'IconButton',
  'Link',
  'Badge',
  'Chip',
  'Tag',
  'Tooltip',
  'Divider',
  'Eyebrow',
  'SectionHeading',
  'Container',
  'Section',
  'Grid',
  // Inputs (4)
  'TextField',
  'Checkbox',
  'SegmentedToggle',
  'ThemeToggle',
  // Data-display (6)
  'Card',
  'IconTile',
  'InfoListItem',
  'StatCard',
  'Avatar',
  'AvatarGroup',
  // Marketing (5)
  'FeatureCard',
  'PricingCard',
  'TeamCard',
  'TrustedByLogos',
  'ContactForm',
  // Layout (4)
  'Navbar',
  'Footer',
  'SectionDivider',
  'PageShell',
] as const;

describe('CatalogPage (T7.1 #265 / AC-02)', () => {
  it('renders the page heading "Component Catalog"', () => {
    renderCatalog();
    expect(
      screen.getByRole('heading', { name: 'Component Catalog' }),
    ).toBeInTheDocument();
  });

  it('renders a ThemeToggle on the page so reviewers can flip light/dark', () => {
    renderCatalog();
    // ThemeToggle renders an icon-only button with aria-label "Toggle dark mode".
    // There are at least two: one in the theme bar, one in the ThemeToggle demo
    // cell, plus any from the rendered Navbar demo. Assert at least one exists.
    const toggles = screen.getAllByRole('button', { name: 'Toggle dark mode' });
    expect(toggles.length).toBeGreaterThanOrEqual(1);
  });

  it.each(EXPECTED_COMPONENT_LABELS)(
    'renders a labeled demo cell for "%s"',
    (label) => {
      renderCatalog();
      // Demo labels are rendered as uppercase text by DemoLabel.
      expect(screen.getByText(label)).toBeInTheDocument();
    },
  );

  it('renders all 5 group section headers (Primitives, Inputs, Data-display, Marketing, Layout)', () => {
    renderCatalog();
    expect(screen.getByRole('heading', { name: 'Primitives' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Inputs' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Data-display' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Marketing' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Layout' })).toBeInTheDocument();
  });

  it('renders the coverage summary mentioning 32 components', () => {
    const { container } = renderCatalog();
    expect(
      within(container).getByText(/32 components rendered/),
    ).toBeInTheDocument();
  });

  it('renders multiple Button variants (primary, secondary, ghost)', () => {
    renderCatalog();
    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Secondary' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ghost' })).toBeInTheDocument();
  });

  it('renders disabled Button states', () => {
    renderCatalog();
    const disabledButtons = screen
      .getAllByRole('button', { name: 'Disabled' })
      .filter((btn) => btn.hasAttribute('disabled'));
    expect(disabledButtons.length).toBeGreaterThanOrEqual(1);
  });

  it('renders all 4 Badge tones (accent, success, warning, error)', () => {
    renderCatalog();
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('renders 3 PricingCard tiers (Starter, Pro, Enterprise)', () => {
    renderCatalog();
    expect(screen.getByText('Starter')).toBeInTheDocument();
    expect(screen.getByText('Pro')).toBeInTheDocument();
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
  });

  it('renders the Popular Choice badge on the Pro tier', () => {
    renderCatalog();
    expect(screen.getByText('Popular Choice')).toBeInTheDocument();
  });

  it('renders 4 TeamCards with team member names', () => {
    renderCatalog();
    expect(screen.getByText('Marcus Chen')).toBeInTheDocument();
    expect(screen.getByText('Zarah Vance')).toBeInTheDocument();
    expect(screen.getByText("Liam O'Connor")).toBeInTheDocument();
    expect(screen.getByText('Devon Brooks')).toBeInTheDocument();
  });

  it('renders 6 TrustedByLogos wordmarks', () => {
    renderCatalog();
    expect(screen.getByText('Vercel')).toBeInTheDocument();
    expect(screen.getByText('Stripe')).toBeInTheDocument();
    expect(screen.getByText('Figma')).toBeInTheDocument();
    expect(screen.getByText('Linear')).toBeInTheDocument();
    expect(screen.getByText('Supabase')).toBeInTheDocument();
    expect(screen.getByText('Datadog')).toBeInTheDocument();
  });

  it('renders a SegmentedToggle with Monthly/Annual options', () => {
    renderCatalog();
    // Multiple "Monthly"/"Annual" labels exist (segmented toggle + pricing);
    // assert at least one of each.
    expect(screen.getAllByText('Monthly').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Annual').length).toBeGreaterThanOrEqual(1);
  });

  it('renders the ContactForm with Name, Email, Message fields', () => {
    renderCatalog();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
  });
});

describe('CatalogPage — dark theme (AC-02 both themes)', () => {
  function renderCatalogDark() {
    return render(
      <ThemeProvider defaultMode="dark">
        <MemoryRouter initialEntries={['/dev/catalog']}>
          <CatalogPage />
        </MemoryRouter>
      </ThemeProvider>,
    );
  }

  it('renders the page heading in dark mode', () => {
    renderCatalogDark();
    expect(
      screen.getByRole('heading', { name: 'Component Catalog' }),
    ).toBeInTheDocument();
  });

  it('renders all component demo labels in dark mode', () => {
    renderCatalogDark();
    EXPECTED_COMPONENT_LABELS.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });
});
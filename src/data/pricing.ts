/**
 * Pricing tier interfaces + mock data (FR-05, S-05, D13).
 *
 * 3 tiers × monthly/annual prices; the middle tier is the highlighted
 * "Popular Choice" card (popular=true + badge text). Features are typed as
 * `{ label, included }` so the checklist can render a muted dash for items
 * not included in a tier (Figma-faithful: every tier shows the same feature
 * rows, with included/excluded state per tier).
 *
 * No `any` (NFR-05). All values realistic but clearly fictional.
 */

export type BillingPeriod = 'monthly' | 'annual';

/** A single feature row in a tier checklist. */
export interface PricingFeature {
  /** Feature description shown next to the check/dash icon. */
  label: string;
  /** true → check-circle icon + full-color text; false → muted dash + muted text. */
  included: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: PricingFeature[];
  cta: { label: string; href: string };
  /** Whether this tier is the highlighted "Popular Choice" card. */
  popular: boolean;
  /** Badge text shown when `popular` is true (e.g. "Popular Choice"). */
  badge?: string;
}

/**
 * Shared feature row labels across all 3 tiers — each tier toggles `included`
 * per row. This mirrors the Figma pricing-cards layout where every card shows
 * the same feature list with per-tier enabled/disabled state.
 */
const FEATURE_LABELS = [
  'Up to 3 projects',
  'Community support',
  'Basic analytics dashboard',
  'Team collaboration',
  'Priority email support',
  'Advanced role permissions',
  'SSO & SAML integration',
  'Dedicated success manager',
] as const;

function features(flags: readonly boolean[]): PricingFeature[] {
  return FEATURE_LABELS.map((label, index) => ({ label, included: flags[index] }));
}

/**
 * 3 pricing tiers (Free / Pro / Team). Pro is the highlighted middle tier.
 * Annual prices reflect a ~17% discount vs 12× monthly (realistic SaaS shape).
 */
export const pricingTiers: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'For individuals exploring the platform.',
    features: features([true, true, false, false, false, false, false, false]),
    cta: { label: 'Get started', href: '/contact' },
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 29,
    annualPrice: 290,
    description: 'For small teams that need more power and support.',
    features: features([true, true, true, true, true, false, false, false]),
    cta: { label: 'Start free trial', href: '/contact' },
    popular: true,
    badge: 'Popular Choice',
  },
  {
    id: 'team',
    name: 'Team',
    monthlyPrice: 79,
    annualPrice: 790,
    description: 'For growing organizations with advanced needs.',
    features: features([true, true, true, true, true, true, true, true]),
    cta: { label: 'Contact sales', href: '/contact' },
    popular: false,
  },
];

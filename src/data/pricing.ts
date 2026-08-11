/**
 * Pricing tier interfaces (FR-05, S-05).
 * 3 tiers × monthly/annual prices; popular flag + badge on the middle tier.
 */
export type BillingPeriod = 'monthly' | 'annual';

export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  /** Whether this tier is the highlighted "Popular Choice" card. */
  popular: boolean;
  /** Badge text shown when `popular` is true (e.g. "Popular Choice"). */
  badge?: string;
}
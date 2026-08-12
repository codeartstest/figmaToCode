import { Pricing } from '../sections/Pricing';

/**
 * PricingPage (`/pricing`) — renders the Pricing section (3 tiers + Monthly/
 * Annual SegmentedToggle + Popular Choice badge per requirement.md §3 S-05 /
 * FR-05 / D13). Navbar + Footer are provided by `PageShell` (routes.tsx).
 */
export default function PricingPage() {
  return <Pricing />;
}

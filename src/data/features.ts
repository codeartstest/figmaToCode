/**
 * Feature section data (FR-04, S-04).
 *
 * 3 feature cards: IconTile (accent-tint bg + icon) + title + description.
 * Icons map to the Figma-exported feature SVGs (icon-trending-up,
 * icon-shield-check, icon-chart-network-feature) re-exposed as inline
 * theme-aware components in `components/icons/icons.tsx`.
 */
export type FeatureIconName = 'trending-up' | 'shield-check' | 'chart-network';

export interface FeatureItem {
  id: string;
  icon: FeatureIconName;
  title: string;
  description: string;
}

export const featureItems: FeatureItem[] = [
  {
    id: 'real-time-analytics',
    icon: 'trending-up',
    title: 'Real-time analytics',
    description:
      'Track growth metrics and user behavior as they happen, with dashboards your whole team can read at a glance.',
  },
  {
    id: 'enterprise-security',
    icon: 'shield-check',
    title: 'Enterprise-grade security',
    description:
      'SOC 2 Type II, SSO/SAML, and granular role-based access keep your data protected end to end.',
  },
  {
    id: 'connected-workflows',
    icon: 'chart-network',
    title: 'Connected workflows',
    description:
      'Sync with the 30+ tools your team already uses — from Vercel to Datadog — in a single click.',
  },
];

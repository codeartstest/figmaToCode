/**
 * Feature section data interfaces (FR-04, S-04).
 * 3 feature cards with IconTile + title + description.
 */
export type FeatureIconName = 'trending-up' | 'shield-check' | 'chart-network';

export interface FeatureItem {
  id: string;
  icon: FeatureIconName;
  title: string;
  description: string;
}
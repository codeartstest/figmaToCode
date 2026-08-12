import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import type { ComponentType } from 'react';
import type { SVGProps } from 'react';
import { Section } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { FeatureCard } from '../components/marketing/FeatureCard';
import {
  TrendingUpIcon,
  ShieldCheckIcon,
  ChartNetworkFeatureIcon,
} from '../components/icons/icons';
import { featureItems, type FeatureIconName } from '../data/features';

/**
 * Nexus Features — home page features grid (FR-04, S-04 / T3.3 #255).
 *
 * 3 `FeatureCard`s, each with an `IconTile` (accent-tint bg + feature icon) +
 * title + description. Hover lift is baked into `FeatureCard` (translateY(-4px)
 * + shadow). NO click-to-open modal (S-04b). Uses the 3 Figma feature icons
 * (trending-up / shield-check / chart-network). Token-only styling.
 *
 * The grid is 1 column below the `md` breakpoint and 3 columns at `md`+ for
 * graceful reflow without dedicated mobile/tablet layouts (NFR-02b).
 */

type FeatureIconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS: Record<FeatureIconName, FeatureIconComponent> = {
  'trending-up': TrendingUpIcon,
  'shield-check': ShieldCheckIcon,
  'chart-network': ChartNetworkFeatureIcon,
};

const FeatureGrid = styled(Box, { name: 'NexusFeatureGrid' })(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(3),
  marginTop: theme.spacing(6),
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
}));

export function Features() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need, in one platform"
          subtitle="Three pillars that keep your team shipping — without the tool sprawl."
        />
        <FeatureGrid>
          {featureItems.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <FeatureCard
                key={item.id}
                icon={<Icon />}
                title={item.title}
                description={item.description}
              />
            );
          })}
        </FeatureGrid>
      </Container>
    </Section>
  );
}
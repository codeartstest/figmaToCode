import { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import { Container } from '../components/primitives/Container';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Grid } from '../components/primitives/Grid';
import { SegmentedToggle } from '../components/inputs/SegmentedToggle';
import { PricingCard } from '../components/marketing/PricingCard';
import { pricingTiers, type BillingPeriod } from '../data/pricing';

/**
 * Nexus Pricing section (S-05 / FR-05 / D13).
 *
 * 3 `PricingCard`s in a row with a `SegmentedToggle` (Monthly/Annual) that
 * switches the displayed price on every card. The middle tier (Pro) is
 * highlighted with a "Popular Choice" badge + 2px solid accent border +
 * elevated shadow (handled inside `PricingCard` via the `popular` flag).
 *
 * No MUI Switch, no "Save 20%" badge, no gradient border (D13 — Figma wins).
 */

const TOGGLE_OPTIONS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'annual', label: 'Annual' },
] as const;

const ToggleWrap = styled(Box, { name: 'NexusPricingToggleWrap' })(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  marginTop: theme.spacing(4),
  marginBottom: theme.spacing(6),
}));

const CardsGrid = styled(Grid, { name: 'NexusPricingCardsGrid' })(({ theme }) => ({
  // Align card tops so the popular badge on the middle tier doesn't shift
  // the price/feature rows out of alignment with the side cards.
  alignItems: 'stretch',
  marginTop: theme.spacing(2),
}));

export function Pricing() {
  const [billing, setBilling] = useState<BillingPeriod>('monthly');

  return (
    <Section spacing="lg" id="pricing">
      <Container>
        <SectionHeading
          eyebrow="Flexible Tiers"
          title="Simple, transparent pricing"
          subtitle="Choose a plan that fits your team. Switch between monthly and annual billing — no hidden fees."
        />
        <ToggleWrap>
          <SegmentedToggle
            options={TOGGLE_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
            value={billing}
            onChange={(next) => setBilling(next as BillingPeriod)}
            label="Billing period"
          />
        </ToggleWrap>
        <CardsGrid container spacing={3}>
          {pricingTiers.map((tier) => (
            <Grid key={tier.id} item xs={12} md={4}>
              <PricingCard tier={tier} billing={billing} />
            </Grid>
          ))}
        </CardsGrid>
      </Container>
    </Section>
  );
}
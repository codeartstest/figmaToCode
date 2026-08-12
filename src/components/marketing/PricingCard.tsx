import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { Card } from '../data-display/Card';
import { Badge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { CheckCircleIcon } from '../icons/icons';
import type { PricingTier, BillingPeriod } from '../../data/pricing';

/**
 * Nexus PricingCard — tier card with name, price (Monthly/Annual), feature
 * checklist, and CTA. Popular tier highlighted with 2px accent border +
 * "Popular Choice" badge + elevated shadow. No MUI Switch, no "Save 20%",
 * no gradient border (D13, Figma wins).
 *
 * Feature rows render `icon-check-circle.svg` for included items and a muted
 * dash for excluded items (per Figma pricing-cards layout).
 */
export interface PricingCardProps {
  tier: PricingTier;
  billing: BillingPeriod;
  sx?: SxProps<Theme>;
}

const PricingCardRoot = styled(Card, {
  name: 'NexusPricingCard',
  shouldForwardProp: (prop) => prop !== 'popular',
})<{ popular?: boolean }>(({ popular = false, theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  padding: theme.spacing(3),
  height: '100%',
  ...(popular && {
    borderWidth: 2,
    borderStyle: 'solid',
    borderColor: theme.palette.primary.main,
    // Elevated shadow on the highlighted tier (D13). shadows[2] is reserved
    // as a stronger elevation than the default card shadows[1]; falls back
    // to a theme-aware elevated shadow via the sx prop below.
    boxShadow: theme.shadows[2],
  }),
}));

const FeatureRow = styled(Box, {
  name: 'NexusPricingFeatureRow',
  shouldForwardProp: (prop) => prop !== 'included',
})<{ included?: boolean }>(({ included = true, theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: included ? theme.palette.text.primary : theme.palette.text.disabled,
}));

/**
 * Muted dash icon for excluded features — a 10×10 inline SVG matching the
 * CheckCircleIcon footprint so the checklist rows align across tiers.
 * `aria-hidden` because the included/excluded state is already conveyed by
 * the row text color (sighted users) and the label is the accessible name.
 */
function DashIcon() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 5H8" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export function PricingCard({ tier, billing, sx }: PricingCardProps) {
  const price = billing === 'monthly' ? tier.monthlyPrice : tier.annualPrice;
  return (
    <PricingCardRoot popular={tier.popular} sx={sx}>
      {tier.popular && tier.badge ? <Badge tone="accent">{tier.badge}</Badge> : null}
      <Typography variant="h6" component="div" sx={{ color: 'text.primary' }}>
        {tier.name}
      </Typography>
      {tier.description ? (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {tier.description}
        </Typography>
      ) : null}
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5 }}>
        <Typography variant="priceDisplay" component="span" sx={{ color: 'text.primary' }}>
          ${price}
        </Typography>
        <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
          /{billing === 'monthly' ? 'mo' : 'yr'}
        </Typography>
      </Box>
      <Box
        component="ul"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          flexGrow: 1,
          listStyle: 'none',
          padding: 0,
          margin: 0,
        }}
      >
        {tier.features.map((feature) => (
          <Box component="li" key={feature.label}>
            <FeatureRow included={feature.included}>
              {feature.included ? <CheckCircleIcon /> : <DashIcon />}
              <Typography variant="body2" sx={{ color: 'inherit' }}>
                {feature.label}
              </Typography>
            </FeatureRow>
          </Box>
        ))}
      </Box>
      <Button variant={tier.popular ? 'primary' : 'secondary'} fullWidth>
        {tier.cta.label}
      </Button>
    </PricingCardRoot>
  );
}

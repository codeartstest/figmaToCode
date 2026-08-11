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
 * checklist, and CTA. Popular tier highlighted with 2px accent border + badge.
 * No MUI Switch, no "Save 20%", no gradient border (D13, Figma wins).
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
    borderColor: theme.palette.primary.main,
  }),
}));

const FeatureRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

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
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
        {tier.features.map((feature) => (
          <FeatureRow key={feature}>
            <CheckCircleIcon />
            <Typography variant="body2" sx={{ color: 'text.primary' }}>
              {feature}
            </Typography>
          </FeatureRow>
        ))}
      </Box>
      <Button variant={tier.popular ? 'primary' : 'secondary'} fullWidth>
        {tier.cta.label}
      </Button>
    </PricingCardRoot>
  );
}
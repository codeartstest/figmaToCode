import { styled } from '@mui/material/styles';
import { Card as MuiCard, type CardProps as MuiCardProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus Card — elevated surface (radius 16, border.default, soft shadow).
 * Base for FeatureCard, PricingCard, TeamCard. Token-only styling.
 */
export type CardProps = MuiCardProps;

const CardRoot = styled(MuiCard, { name: 'NexusCard' })(({ theme }) => ({
  borderRadius: radius.xl,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: theme.palette.divider,
  boxShadow: theme.shadows[1],
  overflow: 'hidden',
}));

export function Card({ sx, ...props }: CardProps) {
  return <CardRoot sx={sx} {...props} />;
}
import { styled } from '@mui/material/styles';
import { Box, type BoxProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus Badge — standalone pill label ("Popular Choice" badge on the popular
 * pricing tier). Figma: 11px / 700 / uppercase, pill radius, solid accent bg.
 * Distinct from {@link Chip} (interactive) and {@link Tag} (subtle inline).
 */
export type BadgeTone = 'accent' | 'success' | 'warning' | 'error';

export interface BadgeProps extends Omit<BoxProps, 'color'> {
  tone?: BadgeTone;
}

const BadgeRoot = styled(Box, {
  name: 'NexusBadge',
  shouldForwardProp: (prop) => prop !== 'tone',
})<{ tone?: BadgeTone }>(({ tone = 'accent', theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  paddingLeft: theme.spacing(1.5),
  paddingRight: theme.spacing(1.5),
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
  borderRadius: radius.pill,
  ...theme.typography.badgeText,
  ...(tone === 'accent' && {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  }),
  ...(tone === 'success' && {
    backgroundColor: theme.palette.success.main,
    color: theme.palette.success.contrastText,
  }),
  ...(tone === 'warning' && {
    backgroundColor: theme.palette.warning.main,
    color: theme.palette.warning.contrastText,
  }),
  ...(tone === 'error' && {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  }),
}));

export function Badge({ tone = 'accent', sx, ...props }: BadgeProps) {
  return <BadgeRoot component="span" tone={tone} sx={sx} {...props} />;
}

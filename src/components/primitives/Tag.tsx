import { styled } from '@mui/material/styles';
import { Box, type BoxProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus Tag — minimal inline label with a hairline border (category meta,
 * footer/legal etc.). Subtle: text.secondary + divider border. Distinct from
 * {@link Badge} (prominent filled pill) and {@link Chip} (interactive).
 */
export interface TagProps extends Omit<BoxProps, 'color'> {}

const TagRoot = styled(Box, { name: 'NexusTag' })(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  paddingTop: theme.spacing(0.25),
  paddingBottom: theme.spacing(0.25),
  borderRadius: radius.sm,
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: theme.palette.divider,
}));

export function Tag({ sx, ...props }: TagProps) {
  return <TagRoot component="span" sx={sx} {...props} />;
}

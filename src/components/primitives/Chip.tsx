import { forwardRef } from 'react';
import { styled } from '@mui/material/styles';
import { Chip as MuiChip, type ChipProps as MuiChipProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus Chip — selection/filter chip (wraps MUI Chip). Pill radius, no
 * uppercase. Token-only styling; behavior (deletable/selected) inherited from
 * MUI.
 */
export interface ChipProps extends MuiChipProps {}

const ChipRoot = styled(MuiChip, { name: 'NexusChip' })({
  borderRadius: radius.pill,
  textTransform: 'none',
  fontWeight: 600,
});

export const Chip = forwardRef<HTMLDivElement, ChipProps>(function Chip(
  { sx, ...props },
  ref,
) {
  return <ChipRoot ref={ref} sx={sx} {...props} />;
});

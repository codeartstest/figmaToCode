import { styled } from '@mui/material/styles';
import { Divider as MuiDivider, type DividerProps as MuiDividerProps } from '@mui/material';

/**
 * Nexus Divider — straight, solid hairline per Figma (no curved variants).
 * Color sourced from `theme.palette.divider` (= border.default).
 */
export interface DividerProps extends MuiDividerProps {}

const DividerRoot = styled(MuiDivider, { name: 'NexusDivider' })(({ theme }) => ({
  borderColor: theme.palette.divider,
}));

export function Divider({ sx, ...props }: DividerProps) {
  return <DividerRoot sx={sx} {...props} />;
}

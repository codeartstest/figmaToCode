import { styled } from '@mui/material/styles';
import { Divider as MuiDivider, type DividerProps as MuiDividerProps } from '@mui/material';

/**
 * Nexus SectionDivider — straight, solid hairline per Figma (no curved
 * variants). Wraps MUI Divider with section-level vertical margins (tokens).
 */
export type SectionDividerProps = MuiDividerProps;

const SectionDividerRoot = styled(MuiDivider, { name: 'NexusSectionDivider' })(
  ({ theme }) => ({
    borderColor: theme.palette.divider,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
  }),
);

export function SectionDivider({ sx, ...props }: SectionDividerProps) {
  return <SectionDividerRoot sx={sx} {...props} />;
}
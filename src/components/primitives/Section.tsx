import { styled } from '@mui/material/styles';
import { Box, type BoxProps } from '@mui/material';

/**
 * Nexus Section — a `<section>` wrapper with token-scaled vertical padding
 * (Figma ranges 56–100px) and an optional subtle background for alternating
 * section bands.
 */
export type SectionSpacing = 'sm' | 'md' | 'lg';

export interface SectionProps extends BoxProps {
  spacing?: SectionSpacing;
  bg?: 'default' | 'subtle';
}

const SectionRoot = styled(Box, {
  name: 'NexusSection',
  shouldForwardProp: (prop) => prop !== 'spacing' && prop !== 'bg',
})<SectionProps>(({ spacing = 'md', bg = 'default', theme }) => ({
  ...(spacing === 'sm' && {
    paddingTop: theme.spacing(6),
    paddingBottom: theme.spacing(6),
    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing(8),
      paddingBottom: theme.spacing(8),
    },
  }),
  ...(spacing === 'md' && {
    paddingTop: theme.spacing(7),
    paddingBottom: theme.spacing(7),
    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing(10),
      paddingBottom: theme.spacing(10),
    },
  }),
  ...(spacing === 'lg' && {
    paddingTop: theme.spacing(8),
    paddingBottom: theme.spacing(8),
    [theme.breakpoints.up('md')]: {
      paddingTop: theme.spacing(12),
      paddingBottom: theme.spacing(12),
    },
  }),
  ...(bg === 'subtle'
    ? { backgroundColor: theme.palette.nexus.bg.subtle }
    : { backgroundColor: theme.palette.background.default }),
}));

export function Section({ spacing = 'md', bg = 'default', sx, ...props }: SectionProps) {
  return <SectionRoot component="section" spacing={spacing} bg={bg} sx={sx} {...props} />;
}

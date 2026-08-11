import type { ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { radius } from '../../theme/tokens';

/**
 * Nexus IconTile — accent-tinted square container for a feature icon
 * (Figma: #EFF6FF bg + radius 8, 48×48 with 24×24 icon). The `children`
 * (an inline icon component) inherits `currentColor` = accent.primary.
 */
export interface IconTileProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}

const IconTileRoot = styled(Box, { name: 'NexusIconTile' })(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: theme.spacing(6),
  height: theme.spacing(6),
  borderRadius: radius.md,
  backgroundColor: theme.palette.nexus.accent.tint,
  color: theme.palette.primary.main,
  flexShrink: 0,
}));

export function IconTile({ children, sx }: IconTileProps) {
  return <IconTileRoot sx={sx}>{children}</IconTileRoot>;
}
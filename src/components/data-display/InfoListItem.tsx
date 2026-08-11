import type { ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';


/**
 * Nexus InfoListItem — icon + label + value row (contact info block).
 * The icon inherits `currentColor` = accent.primary; label is fieldLabel,
 * value is body1. Token-only layout.
 */
export interface InfoListItemProps {
  icon: ReactNode;
  label: string;
  value: string;
  sx?: SxProps<Theme>;
}

const InfoListItemRoot = styled(Box, { name: 'NexusInfoListItem' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  color: theme.palette.primary.main,
}));

const InfoListItemText = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.25),
}));

export function InfoListItem({ icon, label, value, sx }: InfoListItemProps) {
  return (
    <InfoListItemRoot sx={sx}>
      {icon}
      <InfoListItemText>
        <Typography variant="fieldLabel" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.primary' }}>
          {value}
        </Typography>
      </InfoListItemText>
    </InfoListItemRoot>
  );
}
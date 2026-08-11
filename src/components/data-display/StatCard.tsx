import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';

/**
 * Nexus StatCard — large numeral (40px/800 statValue) + label.
 * Used in the About page stats row (FR-07). The count-up animation is
 * handled by the section component (IntersectionObserver); this component
 * is presentational only — it renders whatever `value` is passed.
 */
export interface StatCardProps {
  value: number;
  label: string;
  /** Optional suffix like "%" or "+". */
  suffix?: string;
  sx?: SxProps<Theme>;
}

const StatCardRoot = styled(Box, { name: 'NexusStatCard' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(1),
  textAlign: 'center',
}));

export function StatCard({ value, label, suffix, sx }: StatCardProps) {
  return (
    <StatCardRoot sx={sx}>
      <Typography variant="statValue" component="div" sx={{ color: 'text.primary' }}>
        {value}
        {suffix}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
    </StatCardRoot>
  );
}
import type { ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { Card } from '../data-display/Card';
import { IconTile } from '../data-display/IconTile';

/**
 * Nexus FeatureCard — IconTile (accent-tint) + title + description with
 * hover lift (translateY(-4px)). 3 cards in the home Features section (FR-04).
 */
export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  sx?: SxProps<Theme>;
}

const FeatureCardRoot = styled(Card, { name: 'NexusFeatureCard' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  padding: theme.spacing(3),
  height: '100%',
  transition: theme.transitions.create(['box-shadow', 'transform']),
  ':hover': {
    transform: `translateY(${theme.spacing(-0.5)})`,
  },
}));

export function FeatureCard({ icon, title, description, sx }: FeatureCardProps) {
  return (
    <FeatureCardRoot sx={sx}>
      <IconTile>{icon}</IconTile>
      <Typography variant="h5" component="h3" sx={{ color: 'text.primary' }}>
        {title}
      </Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        {description}
      </Typography>
    </FeatureCardRoot>
  );
}
import { styled } from '@mui/material/styles';
import { Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { Card } from '../data-display/Card';
import { Avatar } from '../data-display/Avatar';
import type { TeamMember } from '../../data/team';

/**
 * Nexus TeamCard — avatar + name + role only (NO socials/badges per Figma D17).
 * Used in the About page team grid (FR-08, S-08).
 */
export interface TeamCardProps {
  member: TeamMember;
  sx?: SxProps<Theme>;
}

const TeamCardRoot = styled(Card, { name: 'NexusTeamCard' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(3),
  textAlign: 'center',
}));

export function TeamCard({ member, sx }: TeamCardProps) {
  return (
    <TeamCardRoot sx={sx}>
      <Avatar src={member.avatar} alt={member.name} />
      <Typography variant="nameTitle" component="div" sx={{ color: 'text.primary' }}>
        {member.name}
      </Typography>
      <Typography variant="roleText" sx={{ color: 'text.secondary' }}>
        {member.role}
      </Typography>
    </TeamCardRoot>
  );
}
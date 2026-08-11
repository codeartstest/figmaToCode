import { styled } from '@mui/material/styles';
import { Avatar as MuiAvatar, type AvatarProps as MuiAvatarProps } from '@mui/material';


/**
 * Nexus Avatar — team member photo (PNG from src/assets/figma/).
 * 80px circle with hairline border. Token-only sizing via theme.spacing.
 */
export type AvatarProps = MuiAvatarProps;

const AvatarRoot = styled(MuiAvatar, { name: 'NexusAvatar' })(({ theme }) => ({
  width: theme.spacing(10),
  height: theme.spacing(10),
  borderRadius: '50%',
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: theme.palette.divider,
}));

export function Avatar({ sx, ...props }: AvatarProps) {
  return <AvatarRoot sx={sx} {...props} />;
}
import { AvatarGroup as MuiAvatarGroup, type AvatarGroupProps as MuiAvatarGroupProps } from '@mui/material';

/**
 * Nexus AvatarGroup — thin wrapper over MUI AvatarGroup.
 * Default max=4 (matches the team grid). Consumers can override.
 */
export type AvatarGroupProps = MuiAvatarGroupProps;

export function AvatarGroup({ max = 4, sx, ...props }: AvatarGroupProps) {
  return <MuiAvatarGroup max={max} sx={sx} {...props} />;
}
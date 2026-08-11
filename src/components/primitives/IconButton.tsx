import { styled } from '@mui/material/styles';
import { IconButton as MuiIconButton, type IconButtonProps as MuiIconButtonProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus IconButton — icon-only button (theme toggle, etc.). Requires an
 * `aria-label` from the consumer for accessibility (icon-only interactive
 * elements, NFR-03d). Token-only styling: radius + subtle hover tint.
 */
export type IconButtonProps = MuiIconButtonProps;

export const IconButton = styled(MuiIconButton, {
  name: 'NexusIconButton',
  shouldForwardProp: (prop) => prop !== 'nexusVariant',
})(({ theme }) => ({
  borderRadius: radius.md2,
  color: theme.palette.text.secondary,
  ':hover': { bgcolor: theme.palette.nexus.bg.subtle, color: theme.palette.text.primary },
  ':focus-visible': { outline: `2px solid ${theme.palette.nexus.accent.primary}` },
}));

import { forwardRef } from 'react';
import { styled } from '@mui/material/styles';
import { Link as MuiLink, type LinkProps as MuiLinkProps } from '@mui/material';

/**
 * Nexus Link — text link with no underline and accent hover. Supports the
 * `component` prop so callers can pass a react-router `RouterLink` for SPA
 * navigation (used by the Navbar). Token-only: text.primary -> primary.main.
 */
export interface LinkProps extends MuiLinkProps {}

const LinkRoot = styled(MuiLink, { name: 'NexusLink' })(({ theme }) => ({
  fontWeight: 500,
  color: theme.palette.text.primary,
  textDecoration: 'none',
  cursor: 'pointer',
  ':hover': { color: theme.palette.primary.main },
  ':focus-visible': { outline: `2px solid ${theme.palette.nexus.accent.primary}` },
}));

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { underline = 'none', sx, ...props },
  ref,
) {
  return <LinkRoot ref={ref} underline={underline} sx={sx} {...props} />;
});

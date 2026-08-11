import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Container } from '../primitives/Container';
import { Button } from '../primitives/Button';
import { ThemeToggle } from '../inputs/ThemeToggle';
import { LogoMark } from '../icons/icons';

/**
 * Nexus Navbar — sticky top navigation (FR-01, S-01).
 * Logo wordmark "Nexus" + 4 nav links + Sign In (ghost) + Get Started (primary)
 * + ThemeToggle. Active link highlighted via useLocation + aria-current="page".
 * NO mega-menu, NO search, NO notification bell, NO profile dropdown (Figma).
 */

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

const NavbarRoot = styled('nav', { name: 'NexusNavbar' })(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: theme.zIndex.appBar,
  backgroundColor: theme.palette.background.default,
  borderBottomWidth: 1,
  borderBottomStyle: 'solid',
  borderBottomColor: theme.palette.divider,
}));

const NavbarInner = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: theme.spacing(8),
  gap: theme.spacing(2),
}));

const Nav = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const Actions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
}));

const LogoLink = styled(RouterLink, { name: 'NexusLogoLink' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  textDecoration: 'none',
  color: theme.palette.primary.main,
}));

const NavLinkStyled = styled(RouterLink, { name: 'NexusNavLink' })(({ theme }) => ({
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  fontWeight: 500,
  fontSize: theme.typography.button.fontSize,
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create('color'),
  ':hover': { color: theme.palette.text.primary },
  '&[aria-current="page"]': { color: theme.palette.primary.main },
}));

export interface NavbarProps {
  sx?: SxProps<Theme>;
}

export function Navbar({ sx }: NavbarProps) {
  const location = useLocation();
  return (
    <NavbarRoot sx={sx}>
      <Container>
        <NavbarInner>
          <LogoLink to="/">
            <LogoMark />
            <Typography variant="h6" component="span">
              Nexus
            </Typography>
          </LogoLink>
          <Nav>
            {NAV_LINKS.map((link) => (
              <NavLinkStyled
                key={link.href}
                to={link.href}
                aria-current={
                  location.pathname === link.href ? 'page' : undefined
                }
              >
                {link.label}
              </NavLinkStyled>
            ))}
          </Nav>
          <Actions>
            <Button variant="ghost">Sign In</Button>
            <Button variant="primary">Get Started</Button>
            <ThemeToggle />
          </Actions>
        </NavbarInner>
      </Container>
    </NavbarRoot>
  );
}

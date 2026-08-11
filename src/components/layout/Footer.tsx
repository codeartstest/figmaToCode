import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from '../primitives/Container';
import { LogoMark } from '../icons/icons';
import type { FooterContent } from '../../data/footer';

/**
 * Nexus Footer — 3 link columns + logo wordmark + legal row (S-10).
 * NO social icons, NO newsletter, NO language selector (D17, Figma wins).
 */

const DEFAULT_FOOTER: FooterContent = {
  brandName: 'Nexus',
  columns: [
    {
      heading: 'Product',
      links: [
        { label: 'Features', href: '/' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      heading: 'Resources',
      links: [
        { label: 'Blog', href: '/' },
        { label: 'Docs', href: '/' },
      ],
    },
  ],
  legalText: '\u00A9 2026 Nexus. All rights reserved.',
};

const FooterRoot = styled('footer', { name: 'NexusFooter' })(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  borderTopWidth: 1,
  borderTopStyle: 'solid',
  borderTopColor: theme.palette.divider,
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(4),
}));

const FooterGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(4),
  paddingBottom: theme.spacing(6),
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '1fr 1fr',
  },
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
  },
}));

const FooterColumn = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1.5),
}));

const FooterLink = styled(RouterLink, { name: 'NexusFooterLink' })(({ theme }) => ({
  color: theme.palette.text.secondary,
  textDecoration: 'none',
  fontSize: theme.typography.body2.fontSize,
  ':hover': { color: theme.palette.text.primary },
}));

const FooterLogoLink = styled(RouterLink, { name: 'NexusFooterLogo' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  textDecoration: 'none',
  color: theme.palette.primary.main,
}));

const FooterLegal = styled(Box)(({ theme }) => ({
  borderTopWidth: 1,
  borderTopStyle: 'solid',
  borderTopColor: theme.palette.divider,
  paddingTop: theme.spacing(3),
}));

export interface FooterProps {
  content?: FooterContent;
  sx?: SxProps<Theme>;
}

export function Footer({ content = DEFAULT_FOOTER, sx }: FooterProps) {
  return (
    <FooterRoot sx={sx}>
      <Container>
        <FooterGrid>
          <FooterLogoLink to="/">
            <LogoMark />
            <Typography variant="h6" component="span">
              {content.brandName}
            </Typography>
          </FooterLogoLink>
          {content.columns.map((column) => (
            <FooterColumn key={column.heading}>
              <Typography variant="footerHeading" sx={{ color: 'text.primary' }}>
                {column.heading}
              </Typography>
              {column.links.map((link) => (
                <FooterLink key={link.label} to={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>
          ))}
        </FooterGrid>
        <FooterLegal>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {content.legalText}
          </Typography>
        </FooterLegal>
      </Container>
    </FooterRoot>
  );
}
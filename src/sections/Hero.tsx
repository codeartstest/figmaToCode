import { useEffect, useState } from 'react';
import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Section } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { Button } from '../components/primitives/Button';
import { heroContent } from '../data/hero';

/**
 * Nexus Hero — home page hero (FR-02, S-02 / T3.1 #253).
 *
 * Text-only: 64px/ExtraBold H1 (`Typography variant="hero"`) + lead copy
 * (`subtitle1` = 18/1.6/400) + 2 CTAs (primary "Get Started" -> /pricing,
 * ghost "Sign In" -> /contact). NO dashboard mockup, NO floating glass cards,
 * NO gradient mesh (dropped after the Figma diff — requirement.md §1.2 / S-02b).
 *
 * Entrance: a subtle fade + slide-up on mount, driven by an `entered` flag so
 * the rise distance is sourced from `theme.spacing(2)` (no hard-coded px —
 * AC-03). The global CssBaseline override in ThemeProvider forces
 * `transition-duration: 0.001ms !important` under `prefers-reduced-motion:
 * reduce`, so the hero appears instantly with no motion (NFR-03c / S-02c).
 *
 * CTAs navigate via `useNavigate` (type-safe, no `any`, real `<button>` semantics
 * with the global accent focus ring). Token-only styling via `styled()` + theme.
 */

const HeroStack = styled(Box, { name: 'NexusHeroStack' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  gap: theme.spacing(3),
  maxWidth: 820,
  marginLeft: 'auto',
  marginRight: 'auto',
  // Entrance transition (token-sourced timing). Initial opacity/transform are
  // set inline via the `entered` flag; reduced-motion degrades this to instant
  // via the global CssBaseline override.
  transition: theme.transitions.create(['opacity', 'transform']),
}));

const CtaRow = styled(Box, { name: 'NexusHeroCtaRow' })(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
}));

export function Hero() {
  const navigate = useNavigate();
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    setEntered(true);
  }, []);

  const { title, subtitle, primaryCta, secondaryCta } = heroContent;

  return (
    <Section spacing="lg">
      <Container>
        <HeroStack
          sx={(theme) => ({
            opacity: entered ? 1 : 0,
            transform: entered
              ? `translateY(${theme.spacing(0)})`
              : `translateY(${theme.spacing(2)})`,
          })}
        >
          <Typography variant="hero" component="h1" sx={{ margin: 0, color: 'text.primary' }}>
            {title}
          </Typography>
          <Typography variant="subtitle1" sx={{ margin: 0, color: 'text.secondary' }}>
            {subtitle}
          </Typography>
          <CtaRow>
            <Button variant="primary" onClick={() => navigate(primaryCta.href)}>
              {primaryCta.label}
            </Button>
            <Button variant="ghost" onClick={() => navigate(secondaryCta.href)}>
              {secondaryCta.label}
            </Button>
          </CtaRow>
        </HeroStack>
      </Container>
    </Section>
  );
}

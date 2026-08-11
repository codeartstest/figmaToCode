import { Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';

/**
 * HomePage stub (`/`) — placeholder until Issue 3 ships the real Home page
 * (Hero + Trusted-by + Features per requirement.md §3 / FR-02..FR-04).
 *
 * Renders inside `PageShell` (Navbar + Outlet + Footer) so navigation + theme
 * toggle already work end-to-end. Replaced wholesale by Issue 3.
 */
export default function HomePage() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="Home"
          title="Nexus — Home"
          subtitle="Hero, Trusted-by, and Features sections arrive in Issue 3."
        />
        <Typography variant="body1" sx={{ mt: 4, color: 'text.secondary' }}>
          Coming in Issue 3.
        </Typography>
      </Container>
    </Section>
  );
}
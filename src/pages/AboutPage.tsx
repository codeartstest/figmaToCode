import { Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';

/**
 * AboutPage stub (`/about`) — placeholder until Issue 5 ships the real About
 * page (Philosophy + Stats row + Team grid per requirement.md §3 / FR-06..FR-08).
 * Replaced wholesale by Issue 5.
 */
export default function AboutPage() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Built by engineers, for engineers"
          subtitle="Philosophy, company stats, and the team grid arrive in Issue 5."
        />
        <Typography variant="body1" sx={{ mt: 4, color: 'text.secondary' }}>
          Coming in Issue 5.
        </Typography>
      </Container>
    </Section>
  );
}
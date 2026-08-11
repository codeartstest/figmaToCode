import { Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';

/**
 * PricingPage stub (`/pricing`) — placeholder until Issue 4 ships the real
 * Pricing page (3 tiers + Monthly/Annual SegmentedToggle + Popular Choice
 * badge per requirement.md §3 / FR-05). Replaced wholesale by Issue 4.
 */
export default function PricingPage() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, flexible pricing"
          subtitle="Three tiers, a Monthly/Annual toggle, and a Popular Choice badge arrive in Issue 4."
        />
        <Typography variant="body1" sx={{ mt: 4, color: 'text.secondary' }}>
          Coming in Issue 4.
        </Typography>
      </Container>
    </Section>
  );
}
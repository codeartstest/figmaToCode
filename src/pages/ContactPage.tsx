import { Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';

/**
 * ContactPage stub (`/contact`) — placeholder until Issue 6 ships the real
 * Contact page (name/email/message form + info block per requirement.md §3 /
 * FR-09). Replaced wholesale by Issue 6.
 */
export default function ContactPage() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          subtitle="The contact form and info block arrive in Issue 6."
        />
        <Typography variant="body1" sx={{ mt: 4, color: 'text.secondary' }}>
          Coming in Issue 6.
        </Typography>
      </Container>
    </Section>
  );
}
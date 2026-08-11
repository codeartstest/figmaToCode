import { Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';

/**
 * CatalogPage stub (`/dev/catalog`) — dev-only component showcase. Placeholder
 * until Issue 7 ships the full catalog rendering every primitive/input/overlay/
 * navigation/feedback/data-display/marketing component in both themes with all
 * states (requirement.md §3 S-12 / FR-12 / AC-02). Replaced wholesale by Issue 7.
 *
 * Not linked from any marketing page — direct URL only.
 */
export default function CatalogPage() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="Dev"
          title="Component Catalog"
          subtitle="Every component, every state, in both themes — arrives in Issue 7."
        />
        <Typography variant="body1" sx={{ mt: 4, color: 'text.secondary' }}>
          Coming in Issue 7.
        </Typography>
      </Container>
    </Section>
  );
}
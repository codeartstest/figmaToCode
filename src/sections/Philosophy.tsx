import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';
import { philosophy } from '../data/about';

/**
 * Nexus Philosophy section (FR-06, S-06) — `/about` page.
 *
 * Eyebrow ("Our Philosophy") + H2 ("Built by engineers, for engineers") + lead
 * paragraph + supporting body copy. Centered, single-column, token-only styling.
 * No supporting visual per Figma (the about hero is text-only).
 */
const BodyCopy = styled(Box, { name: 'NexusPhilosophyBody' })(({ theme }) => ({
  marginTop: theme.spacing(4),
  maxWidth: 720,
  marginLeft: 'auto',
  marginRight: 'auto',
  textAlign: 'center',
}));

export function Philosophy() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow={philosophy.eyebrow}
          title={philosophy.title}
          subtitle={philosophy.lead}
          align="center"
        />
        {philosophy.body ? (
          <BodyCopy>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>
              {philosophy.body}
            </Typography>
          </BodyCopy>
        ) : null}
      </Container>
    </Section>
  );
}
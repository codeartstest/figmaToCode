import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';
import { Section } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { Eyebrow } from '../components/primitives/Eyebrow';
import { TrustedByLogos } from '../components/marketing/TrustedByLogos';
import { trustedByLogos } from '../data/trustedBy';

/**
 * Nexus TrustedBy — home page trusted-by strip (FR-03, S-03 / T3.2 #254).
 *
 * 6 logo wordmarks in a single static row (NO marquee/auto-scroll — Figma is
 * static, S-03a). Optional "Trusted by" eyebrow above the row. Uses the shared
 * `TrustedByLogos` marketing component + `trustedByLogos` mock data. Token-only.
 */

const TrustedByStack = styled(Box, { name: 'NexusTrustedByStack' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(4),
}));

export function TrustedBy() {
  return (
    <Section spacing="sm">
      <Container>
        <TrustedByStack>
          <Eyebrow>Trusted by</Eyebrow>
          <TrustedByLogos logos={trustedByLogos} />
        </TrustedByStack>
      </Container>
    </Section>
  );
}
import { styled } from '@mui/material/styles';
import { Grid } from '../components/primitives/Grid';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';
import { TeamCard } from '../components/marketing/TeamCard';
import { team } from '../data/team';

/**
 * Nexus Team grid (FR-08, S-08) — `/about` page.
 *
 * 4 TeamCards (avatar PNG + name + role only — NO socials/badges per Figma D17).
 * Heading "Meet our small, focused team" per figma-extract.md §e row 13.
 */
const TeamGrid = styled(Grid, { name: 'NexusTeamGrid' })(({ theme }) => ({
  marginTop: theme.spacing(6),
  width: '100%',
}));

export function Team() {
  return (
    <Section spacing="md">
      <Container>
        <SectionHeading eyebrow="Team" title="Meet our small, focused team" align="center" />
        <TeamGrid container spacing={3}>
          {team.map((member) => (
            <Grid item key={member.id} xs={12} sm={6} md={3}>
              <TeamCard member={member} />
            </Grid>
          ))}
        </TeamGrid>
      </Container>
    </Section>
  );
}
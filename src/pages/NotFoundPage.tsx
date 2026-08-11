import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Section } from '../components/primitives/Section';
import { SectionHeading } from '../components/primitives/SectionHeading';
import { Container } from '../components/primitives/Container';
import { Button } from '../components/primitives/Button';

/**
 * NotFoundPage (`*`) — 404 fallback. Keeps the PageShell (Navbar + Footer) so
 * the user can navigate back to a valid route. Token-only styling, accessible
 * heading hierarchy, and a primary CTA back to Home via react-router (no full
 * page reload — FR-01c).
 */
export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="404"
          title="Page not found"
          subtitle="The page you are looking for does not exist or has moved."
        />
        <Button variant="primary" onClick={() => navigate('/')} sx={{ mt: 4 }}>
          Back to Home
        </Button>
        <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
          Status code: 404
        </Typography>
      </Container>
    </Section>
  );
}

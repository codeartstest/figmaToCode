import { Box, Button, Container, Typography } from '@mui/material';
import { ThemeProvider } from './theme/ThemeProvider';
import { useColorMode } from './theme/colorMode';

/**
 * Temporary theme smoke-test surface.
 *
 * Real routing + Navbar/Footer arrive in Issue 2 (PageShell). Until then this
 * proves the ThemeProvider, palette.mode switching, typography variants, and
 * token-only styling all work in BOTH light and dark (T1.2 acceptance).
 */
function ThemeSmokeTest() {
  const { mode, toggleMode } = useColorMode();
  return (
    <Container
      maxWidth={false}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        py: 8,
      }}
    >
      <Typography variant="hero" align="center" sx={{ color: 'text.primary' }}>
        Nexus
      </Typography>
      <Typography variant="subtitle1" align="center" sx={{ color: 'text.secondary' }}>
        Design-system foundation — theme mode: <strong>{mode}</strong>
      </Typography>
      <Button variant="contained" onClick={toggleMode}>
        Toggle theme
      </Button>
    </Container>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Box sx={{ bgcolor: 'background.default' }}>
        <ThemeSmokeTest />
      </Box>
    </ThemeProvider>
  );
}

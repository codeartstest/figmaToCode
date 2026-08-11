import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Box } from '@mui/material';
import { ThemeProvider } from './theme/ThemeProvider';
import { routes } from './routes';

/**
 * App root — ThemeProvider (light/dark + ColorModeContext + persistence) wraps
 * the router so the theme is consistent across every route and the ThemeToggle
 * in Navbar flips `palette.mode` app-wide (T2.2 / FR-11).
 *
 * `ThemeProvider` sits ABOVE `RouterProvider` deliberately: the color-mode
 * state therefore survives route transitions (no remount) and persists across
 * reloads via `localStorage("nexus-theme")` (FR-11b / AC-06).
 */
const router = createBrowserRouter(routes);

export default function App() {
  return (
    <ThemeProvider>
      <Box sx={{ bgcolor: 'background.default' }}>
        <RouterProvider router={router} />
      </Box>
    </ThemeProvider>
  );
}

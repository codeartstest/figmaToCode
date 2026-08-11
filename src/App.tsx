import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Box } from '@mui/material';
import { ThemeProvider } from './theme/ThemeProvider';
import { PageShell } from './components/layout/PageShell';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CatalogPage from './pages/CatalogPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Nexus route table (T2.1 / FR-01).
 *
 * `PageShell` is the layout route element: it renders Navbar + `<Outlet />` +
 * Footer, so every child route inherits the chrome. Active-link highlighting
 * lives in Navbar via `useLocation` + `aria-current="page"`.
 *
 * Routes (requirement.md §3):
 *   `/`            -> HomePage      (Issue 3 fills this in)
 *   `/pricing`     -> PricingPage   (Issue 4)
 *   `/about`       -> AboutPage     (Issue 5)
 *   `/contact`     -> ContactPage   (Issue 6)
 *   `/dev/catalog` -> CatalogPage   (Issue 7 — dev-only, not linked)
 *   `*`            -> NotFoundPage  (404)
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <PageShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'dev/catalog', element: <CatalogPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

/**
 * App root — ThemeProvider (light/dark + ColorModeContext + persistence) wraps
 * the router so the theme is consistent across every route and the ThemeToggle
 * in Navbar flips `palette.mode` app-wide (T2.2 / FR-11).
 */
export default function App() {
  return (
    <ThemeProvider>
      <Box sx={{ bgcolor: 'background.default' }}>
        <RouterProvider router={router} />
      </Box>
    </ThemeProvider>
  );
}

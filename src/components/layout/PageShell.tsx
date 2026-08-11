import { styled } from '@mui/material/styles';

import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Nexus PageShell — layout wrapper for all routed pages (T2.1).
 * Renders Navbar (sticky top) + main content via `<Outlet />` + Footer.
 * The `minHeight: 100vh` ensures the footer sticks to the bottom even
 * on short pages.
 */
const ShellRoot = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
});

const MainContent = styled('main')({
  flexGrow: 1,
});

export function PageShell() {
  return (
    <ShellRoot>
      <Navbar />
      <MainContent>
        <Outlet />
      </MainContent>
      <Footer />
    </ShellRoot>
  );
}
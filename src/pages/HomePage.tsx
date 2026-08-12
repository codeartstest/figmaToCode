import { Hero } from '../sections/Hero';
import { TrustedBy } from '../sections/TrustedBy';
import { Features } from '../sections/Features';

/**
 * HomePage (`/`) — Issue 3 (FR-02 / AC-01 / T3.4 #256).
 *
 * Composes the three home sections in order per requirement.md §3:
 *   Hero -> Trusted-by (6 logos) -> Features (3 cards).
 *
 * Renders inside `PageShell` (Navbar + Outlet + Footer) so navigation + theme
 * toggle are inherited. All content is realistic typed mock data from
 * `src/data/{hero,trustedBy,features}.ts` (no `any`, no backend).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Features />
    </>
  );
}

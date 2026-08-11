import { Philosophy } from '../sections/Philosophy';
import { Stats } from '../sections/Stats';
import { Team } from '../sections/Team';

/**
 * AboutPage (`/about`) — Philosophy + Stats row + Team grid (FR-06/07/08, S-06/07/08).
 *
 * Section order per requirement.md §3: Philosophy ("Built by engineers, for
 * engineers") -> Stats row (4 company stats, count-up on scroll) -> Team grid
 * (4 members). Navbar + Footer are rendered by the PageShell layout route.
 */
export default function AboutPage() {
  return (
    <>
      <Philosophy />
      <Stats />
      <Team />
    </>
  );
}

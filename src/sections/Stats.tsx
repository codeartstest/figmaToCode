import { useEffect, useRef, useState, type RefObject } from 'react';
import { styled } from '@mui/material/styles';
import { Grid } from '../components/primitives/Grid';
import { Section } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { StatCard } from '../components/data-display/StatCard';
import { stats, type StatItem } from '../data/about';

/**
 * Nexus Stats row (FR-07, S-07) — `/about` page.
 *
 * 4 StatCards (40px/800 numeral + label) with a count-up animation 0 -> target
 * triggered when the row scrolls into view (IntersectionObserver). When the user
 * has `prefers-reduced-motion: reduce`, the final values render instantly with no
 * animation (NFR-03c / AC-07). If IntersectionObserver is unavailable (e.g. jsdom
 * without a polyfill), values fall back to rendering immediately.
 *
 * The presentational StatCard lives in components/data-display; this section owns
 * the animation orchestration (IntersectionObserver + rAF count-up).
 */

const COUNT_UP_DURATION_MS = 1500;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const StatsRow = styled(Grid, { name: 'NexusStatsRow' })({
  width: '100%',
});

/** Read the user's reduced-motion preference (NFR-03c / AC-07). */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/**
 * Observe an element and report when it first scrolls into view.
 * Falls back to `inView: true` when IntersectionObserver is unavailable so the
 * stats still render (graceful degradation, not a blank row).
 */
function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.2,
): { ref: RefObject<T>; inView: boolean } {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/**
 * Animate a number from 0 -> target once `active` is true.
 * - When `active` is false, returns 0 (not yet in view).
 * - When `active` is true and the user prefers reduced motion, returns target
 *   immediately (no animation).
 * - Otherwise animates with an easeOutCubic curve over COUNT_UP_DURATION_MS using
 *   requestAnimationFrame, settling exactly on `target`.
 */
function useCountUp(target: number, active: boolean, reducedMotion: boolean): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }
    if (reducedMotion) {
      setValue(target);
      return;
    }
    let rafId = 0;
    const start = Date.now();
    const tick = () => {
      const now = Date.now();
      const progress = Math.min((now - start) / COUNT_UP_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, reducedMotion]);

  return value;
}

/** A single StatCard wired to the count-up animation. */
function AnimatedStat({
  stat,
  inView,
  reducedMotion,
}: {
  stat: StatItem;
  inView: boolean;
  reducedMotion: boolean;
}) {
  const value = useCountUp(stat.value, inView, reducedMotion);
  return <StatCard value={value} label={stat.label} suffix={stat.suffix} />;
}

export function Stats() {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Section spacing="md" bg="subtle">
      <Container>
        <StatsRow container ref={ref} spacing={4}>
          {stats.map((stat) => (
            <Grid item key={stat.id} xs={12} sm={6} md={3}>
              <AnimatedStat stat={stat} inView={inView} reducedMotion={reducedMotion} />
            </Grid>
          ))}
        </StatsRow>
      </Container>
    </Section>
  );
}
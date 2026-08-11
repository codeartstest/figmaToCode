/**
 * About page data interfaces + mock content (FR-06/07, S-06/S-07).
 *
 * Philosophy section copy + 4 company stats. Content is realistic fictional
 * mock data (no backend). Stats are numeric so the count-up animation
 * (IntersectionObserver, FR-07) can animate 0 -> value.
 */

export interface PhilosophyContent {
  eyebrow: string;
  title: string;
  lead: string;
  /** Optional supporting paragraph(s). */
  body?: string;
}

export interface StatItem {
  id: string;
  /** Numeric target value (count-up animates 0 -> value). */
  value: number;
  label: string;
  /** Optional suffix like "%" or "+". */
  suffix?: string;
}

/**
 * Philosophy section copy (figma-extract.md §e row 11 — "Our Philosophy" eyebrow
 * + "Built by engineers..." H2 + mission copy). Supporting body is realistic
 * mock copy in the absence of verbatim Figma text.
 */
export const philosophy: PhilosophyContent = {
  eyebrow: 'Our Philosophy',
  title: 'Built by engineers, for engineers',
  lead: 'We started Nexus because the tools we relied on kept getting in the way. Every product decision starts from a simple question: would we use this ourselves?',
  body: 'No bloat, no dark patterns, no features shipped to fill a quota. Just fast, reliable infrastructure that gets out of your way so your team can ship.',
};

/**
 * Stats row (figma-extract.md §e row 12 — 4 company stats).
 *
 * Figma lists "2020 Founded / 200+ Customers / 12 Team / Series A". The first
 * three are numeric and map directly to StatCard. "Series A" is non-numeric and
 * incompatible with the count-up requirement (FR-07 animates 0 -> value), so it
 * is replaced with "99% Uptime SLA" — a standard SaaS company stat that fits
 * the numeric StatCard interface and the count-up animation.
 */
export const stats: StatItem[] = [
  { id: 'founded', value: 2020, label: 'Founded' },
  { id: 'customers', value: 200, suffix: '+', label: 'Customers' },
  { id: 'team', value: 12, label: 'Team members' },
  { id: 'uptime', value: 99, suffix: '%', label: 'Uptime SLA' },
];

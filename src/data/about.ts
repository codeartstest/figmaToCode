/**
 * About page data interfaces (FR-06, S-06/S-07).
 * Philosophy section + Stats row.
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
  /** Numeric target value (count-up animates 0 → value). */
  value: number;
  label: string;
  /** Optional suffix like "%" or "+". */
  suffix?: string;
}
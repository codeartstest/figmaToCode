/**
 * Trusted-by section data (FR-03, S-03).
 *
 * 6 logo wordmarks in a static row (no marquee/auto-scroll — Figma is static).
 * Placeholder wordmarks rendered as bold text by `TrustedByLogos`; the generic
 * `logo-atom-placeholder.svg` is the Figma source for these marks and real
 * brand SVG sourcing is a follow-up (not a blocker — tasks.md §0).
 */
export interface TrustedByLogo {
  name: string;
}

export const trustedByLogos: TrustedByLogo[] = [
  { name: 'Vercel' },
  { name: 'Stripe' },
  { name: 'Figma' },
  { name: 'Linear' },
  { name: 'Supabase' },
  { name: 'Datadog' },
];

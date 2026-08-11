/**
 * Hero section content interface (FR-02, S-02).
 * Data content comes in Issue 3; here define the typed shape only.
 */
export interface HeroContent {
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}
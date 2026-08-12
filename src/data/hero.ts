/**
 * Hero section content (FR-02, S-02).
 *
 * Text-only hero: 64px/ExtraBold H1 + lead copy + 2 CTAs. No mockup, no
 * floating glass cards, no gradient mesh (dropped after the Figma diff —
 * requirement.md §1.2 / S-02b). Copy is realistic marketing content for the
 * Nexus platform; CTAs route per the Issue 3 dispatch (primary -> /pricing,
 * ghost -> /contact).
 */
export interface HeroContent {
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const heroContent: HeroContent = {
  title: 'Ship faster with the platform engineers trust',
  subtitle:
    'Nexus unifies your metrics, security, and integrations in one place — so your team can stop wrangling tools and start shipping.',
  primaryCta: { label: 'Get Started', href: '/pricing' },
  secondaryCta: { label: 'Sign In', href: '/contact' },
};

import type { NavLink } from './nav';

/**
 * Footer data interfaces (S-10).
 * 3 link columns + logo wordmark + legal row.
 * NO social icons, NO newsletter, NO language selector (D17, Figma wins).
 */
export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export interface FooterContent {
  brandName: string;
  columns: FooterColumn[];
  legalText: string;
}
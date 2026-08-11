/**
 * Team member interface (FR-08, S-08).
 * Avatar (PNG path), name, role only — NO socials/badges per Figma (D17).
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** URL to the avatar PNG (imported from src/assets/figma/ in Issue 5). */
  avatar: string;
}
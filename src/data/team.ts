/**
 * Team member interface + mock data (FR-08, S-08).
 *
 * Avatar (PNG path), name, role only — NO socials/badges per Figma (D17).
 * Avatars are the 4 PNGs exported from Figma (figma-extract.md §g rows 12-15).
 * Vite imports PNGs as URL strings (vite/client types in vite-env.d.ts).
 */
import marcusAvatar from '../assets/figma/avatar-marcus-chen.png';
import zarahAvatar from '../assets/figma/avatar-zarah-vance.png';
import liamAvatar from '../assets/figma/avatar-liam-oconnor.png';
import devonAvatar from '../assets/figma/avatar-devon-brooks.png';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** URL to the avatar PNG (imported from src/assets/figma/). */
  avatar: string;
}

/**
 * The four Nexus team members (figma-extract.md §g — avatar filenames give the
 * names; roles are realistic titles in the absence of verbatim Figma role text).
 */
export const team: TeamMember[] = [
  { id: 'marcus-chen', name: 'Marcus Chen', role: 'Co-founder & CEO', avatar: marcusAvatar },
  { id: 'zarah-vance', name: 'Zarah Vance', role: 'Co-founder & CTO', avatar: zarahAvatar },
  { id: 'liam-oconnor', name: "Liam O'Connor", role: 'Lead Engineer', avatar: liamAvatar },
  { id: 'devon-brooks', name: 'Devon Brooks', role: 'Head of Design', avatar: devonAvatar },
];

/**
 * Single source of truth for KarrierXcel leadership / founders.
 * Names, titles, bios, and portrait manifest paths can be edited here without touching UI components.
 */

import teamImagesManifest from "./team-images.json" with { type: "json" };

export interface TeamLeader {
  id: string;
  name: string;
  initials: string;
  /** Confirm exact title spelling ("Co-Founder" interpreted from "G-Founder") and bios with client */
  role: string;
  bio: string;
  image?: string;
  linkedinUrl?: string;
  confirmWithClient: boolean;
}

const manifestMap = teamImagesManifest as Record<string, string>;

// NOTE (needs client review): Founder bios and portrait photos await client-supplied copy and headshots.
export const TEAM_LEADERS: TeamLeader[] = [
  {
    id: "sushil-nayak",
    name: "Sushil Nayak",
    initials: "SN",
    role: "Founder & CEO",
    bio: "Guides KarrierXcel's strategic vision, digital growth services, and learner ecosystem across India.",
    image: manifestMap["sushil-nayak"] || undefined,
    confirmWithClient: true,
  },
  {
    id: "suvrajyoti-sahoo",
    name: "Suvrajyoti Sahoo",
    initials: "SS",
    role: "Co-Founder",
    bio: "Co-leads operations, client partnerships, and practical capability development at KarrierXcel.",
    image: manifestMap["suvrajyoti-sahoo"] || undefined,
    confirmWithClient: true,
  },
];

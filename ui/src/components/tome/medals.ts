/**
 * How far a person has taken TOME, and what the next step asks of them.
 *
 * The prototype assigns a tier. It does not count live visits. Avery, who
 * this prototype signs in as, is on Silver after three visits in a week.
 */

export type MedalTier = "bronze" | "silver" | "gold" | "diamond";

export interface Medal {
  id: MedalTier;
  mark: string;
  label: string;
  /** What a person at this tier actually does. */
  behavior: string;
  persona: string;
}

export const MEDALS: readonly Medal[] = [
  {
    id: "bronze",
    mark: "🥉",
    label: "Bronze",
    behavior: "Visit to read digests, and bookmark the projects you come back to",
    persona: "Casual readers and scouts",
  },
  {
    id: "silver",
    mark: "🥈",
    label: "Silver",
    behavior: "Talk with the Webex bot, and confirm digests and worklogs",
    persona: "Cross-pod collaborators",
  },
  {
    id: "gold",
    mark: "🥇",
    label: "Gold",
    behavior: "Steward a space, and publish a gist or a standup",
    persona: "Project leads and authors",
  },
  {
    id: "diamond",
    mark: "💎",
    label: "Diamond",
    behavior: "Share and react, and leave comments and kudos across pods",
    persona: "Community anchors",
  },
];

export function medalById(id: MedalTier): Medal {
  const found = MEDALS.find((medal) => medal.id === id);
  if (!found) return MEDALS[0];
  return found;
}

/** The tier this prototype's reader is on, and the one the streak points at. */
export const YOUR_MEDAL: MedalTier = "silver";

export const STREAK_VISITS = 3;

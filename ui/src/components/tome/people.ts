import type { MedalTier } from "@/components/tome/medals";

/**
 * The people a reader can meet in the prototype.
 *
 * Each one has a portrait, a motto, the last thing they wrote, and the role
 * they hold on each space. An edit names one of them; a page the agent wrote
 * names the owner of that space instead.
 */

export interface SpaceRole {
  space: string;
  slug: string;
  role: "Owner" | "Member";
}

export interface Person {
  name: string;
  email: string;
  avatar: string;
  motto: string;
  lastContent: string;
  /** Where their use of TOME has put them. Absent for someone we only have a name for. */
  medal?: MedalTier;
  roles: SpaceRole[];
}

const SPACES: { slug: string; space: string; owner: string }[] = [
  { slug: "ship-weekly", space: "Ship something every week", owner: "Avery Quinn" },
  { slug: "delivery-platform", space: "Delivery platform", owner: "Avery Quinn" },
  { slug: "developer-experience", space: "Developer experience", owner: "Sam Okafor" },
  { slug: "build-pipeline", space: "Build pipeline", owner: "Avery Quinn" },
  { slug: "environment-fleet", space: "Environment fleet", owner: "Sam Okafor" },
  { slug: "release-notes", space: "Release notes", owner: "Priya Raman" },
  { slug: "local-dev-setup", space: "Local development setup", owner: "Sam Okafor" },
  { slug: "review-practice", space: "Review practice", owner: "Avery Quinn" },
  { slug: "incident-response", space: "Incident response", owner: "Jordan Bell" },
  { slug: "on-call-rota", space: "On-call rota", owner: "Jordan Bell" },
  { slug: "access-reviews", space: "Access reviews", owner: "Rowan Imani" },
  { slug: "dependency-policy", space: "Dependency policy", owner: "Rowan Imani" },
  { slug: "developer-research", space: "Developer research", owner: "Sam Okafor" },
  { slug: "launch-notes", space: "Launch notes", owner: "Priya Raman" },
];

function rolesFor(name: string): SpaceRole[] {
  return SPACES.filter((space) => space.owner === name).map((space) => ({
    space: space.space,
    slug: space.slug,
    role: "Owner" as const,
  }));
}

/** The person this prototype signs in as. */
export const READER_EMAIL = "avery.quinn@example.com";

/** A name or an email that is the signed-in reader. */
export function isReader(handle: string): boolean {
  const key = handle.trim().toLowerCase();
  return key === READER_EMAIL || key === "avery quinn";
}

export const PEOPLE: readonly Person[] = [
  {
    name: "Avery Quinn",
    email: READER_EMAIL,
    avatar: "rune",
    motto: "Ship the week in front of you",
    lastContent: "Wrote up the gateway decision",
    medal: "silver",
    roles: rolesFor("Avery Quinn"),
  },
  {
    name: "Sam Okafor",
    email: "sam.okafor@example.com",
    avatar: "comet",
    motto: "Make the first run easy",
    lastContent: "Attached the onboarding repository",
    medal: "gold",
    roles: rolesFor("Sam Okafor"),
  },
  {
    name: "Priya Raman",
    email: "priya.raman@example.com",
    avatar: "visor",
    motto: "Write it down while it's true",
    lastContent: "Moved the observability milestone",
    medal: "silver",
    roles: rolesFor("Priya Raman"),
  },
  {
    name: "Jordan Bell",
    email: "jordan.bell@example.com",
    avatar: "helm",
    motto: "The quiet ones need a name",
    lastContent: "Noted the quiet onboarding project",
    medal: "bronze",
    roles: rolesFor("Jordan Bell"),
  },
  {
    name: "Rowan Imani",
    email: "rowan.imani@example.com",
    avatar: "quark",
    motto: "Name an owner before you leave",
    lastContent: "Checked the retention question",
    medal: "bronze",
    roles: rolesFor("Rowan Imani"),
  },
  {
    name: "Casey Lind",
    email: "casey.lind@example.com",
    avatar: "bolt",
    motto: "Read it before you ship it",
    lastContent: "Followed the pipeline notes",
    medal: "bronze",
    roles: rolesFor("Casey Lind"),
  },
];

/** The signed-in reader's name. A portrait title never stands in for it. */
export const READER_NAME =
  PEOPLE.find((person) => person.email === READER_EMAIL)?.name ?? "You";

/** Everyone else on the medal you hold. */
export function sameMedal(tier: MedalTier): Person[] {
  return PEOPLE.filter((person) => person.medal === tier && person.email !== READER_EMAIL);
}

function known(handle: string): Person | undefined {
  const key = handle.trim().toLowerCase();
  return PEOPLE.find(
    (person) => person.email === key || person.name.toLowerCase() === key,
  );
}

/** A person named by an email or a display name. An agent is not a person. */
export function personByHandle(handle: string): Person | null {
  const key = handle.trim().toLowerCase();
  if (!key || key === "tome-agent" || key === "platform") return null;
  const found = known(handle);
  if (found) return found;
  const email = key.includes("@") ? key : "";
  const name = email
    ? email.split("@")[0].replace(/[._-]+/g, " ")
    : handle.trim();
  return { name, email, avatar: "", motto: "", lastContent: "", roles: [] };
}

/** Who to credit under a page: the person who edited it, or the space owner. */
export function creditFor(
  updatedBy: string,
  slug: string,
): { person: Person; label: "Edited by" | "Owner" } | null {
  const editor = personByHandle(updatedBy);
  if (editor && known(updatedBy)) return { person: editor, label: "Edited by" };
  if (editor?.email) return { person: editor, label: "Edited by" };
  const owner = PEOPLE.find((person) =>
    person.roles.some((role) => role.slug === slug && role.role === "Owner"),
  );
  return owner ? { person: owner, label: "Owner" } : null;
}

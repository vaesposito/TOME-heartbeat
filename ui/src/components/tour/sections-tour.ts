import type { TourStep, TourSubject } from "@/components/tour/tour";

const NO_PROJECT =
  "This step needs a project you can read, and there is not one yet.";

const NO_BHAG =
  "This step needs the BHAG this project sits under, and it is not placed under one.";

const NO_AREA =
  "This step needs the area this project sits under, and it is not placed under one.";

const NO_T3 =
  "This step needs a project (a T3), and there is not one here yet.";

/**
 * The space the section steps are read on.
 *
 * A T3 when the lookup found one, so the closing steps can leave it for the
 * BHAG and the area and then come back to the same rail. Otherwise the space
 * the reader was already in.
 */
function host(subject: TourSubject): string | null {
  return subject.t3Slug ?? subject.slug;
}

function onHost(path: string): (subject: TourSubject) => string | null {
  return (subject) => {
    const slug = host(subject);
    return slug ? `/projects/${slug}/tome${path}` : null;
  };
}

function onLevel(
  pick: (subject: TourSubject) => string | null | undefined,
): (subject: TourSubject) => string | null {
  return (subject) => {
    const slug = pick(subject);
    return slug ? `/projects/${slug}/tome` : null;
  };
}

/**
 * What each section of a space is, then the same rail three levels up.
 *
 * The sections are the rail, not the panels they open: a panel is pages
 * tall, and the row is what a reader looks for the next time. Each step
 * still opens that section, so the thing being named is on the screen beside
 * the row.
 *
 * The last three steps leave the space. A BHAG, an area and a T3 are
 * different kinds of space and the same screen, which is the thing worth
 * walking out to see rather than being told.
 */
export const SECTIONS_TOUR: readonly TourStep[] = [
  {
    id: "overview",
    anchor: "section-overview",
    route: onHost(""),
    unavailable: NO_PROJECT,
    title: "Overview is how the space is going",
    body:
      "Who works here, what needs attention, what was agreed, and where the knowledge comes from. It is the page a space opens on.",
  },
  {
    id: "wiki",
    anchor: "section-wiki",
    route: onHost("/wiki"),
    unavailable: NO_PROJECT,
    title: "Wiki is what this space wrote",
    body:
      "The pages kept here, and the glossary they are written in. A page pinned as stable stays as someone wrote it. A dynamic page is rewritten when the sources are read again.",
  },
  {
    id: "meetings",
    anchor: "section-meetings",
    route: onHost("/meetings"),
    unavailable: NO_PROJECT,
    title: "Meetings are the calls this space listens to",
    body:
      "The recurring calls attached to the space. Once a meeting ends, its transcript becomes pages, so what was said is somewhere to read rather than somewhere to remember.",
  },
  {
    id: "sources",
    anchor: "section-sources",
    route: onHost("/sources"),
    unavailable: NO_PROJECT,
    title: "Sources are where the material came from",
    body:
      "Grouped by the system it was read from — a repository, a wiki space, a room — rather than by the folder it landed in. The count is how many systems are attached, and a system with nothing read from it yet still counts.",
  },
  {
    id: "notes",
    anchor: "section-notes",
    route: onHost("/gists"),
    unavailable: NO_PROJECT,
    title: "Notes stay out of the wiki",
    body:
      "A prompt, an agent memory, a scrap of context. Kept because they are useful, and kept apart so they do not become a page someone has to maintain.",
  },
  {
    id: "worklogs",
    anchor: "section-worklogs",
    route: onHost("/worklogs"),
    unavailable: NO_PROJECT,
    title: "Worklogs are one log per person",
    body:
      "What each person on the team has been doing, kept under their own name. Someone who has written nothing yet still has a place here.",
  },
  {
    id: "related",
    anchor: "space-related",
    route: onHost("/related"),
    unavailable: NO_PROJECT,
    title: "Related content was written somewhere else",
    body:
      "Pages that live in another space and tag this one. They show up here, and this space's agent can read them, without anyone copying them across.",
  },
  {
    id: "settings",
    anchor: "section-settings",
    route: onHost("/settings"),
    unavailable: NO_PROJECT,
    title: "Settings is how the space is set up",
    body:
      "What it reads, who can change it, and how it behaves. It sits below the rest of the rail on purpose: it configures the space rather than being one of the things the space holds.",
  },
  {
    id: "bhag",
    anchor: "section-overview",
    route: onLevel((subject) => subject.bhagSlug),
    unavailable: NO_BHAG,
    title: "A BHAG has the same sections",
    body:
      "This is the goal above the project you were just in, and the rail is the same one: Overview, Wiki, Meetings, Sources, Notes, Related content, Settings. What changes is the scope of the pages, not the places they live.",
  },
  {
    id: "area",
    anchor: "section-overview",
    route: onLevel((subject) => subject.areaSlug),
    unavailable: NO_AREA,
    title: "An area does too",
    body:
      "The area between that goal and the project. Same sections, same order. An area gathers the projects under it, and each of those projects is a space of this shape.",
  },
  {
    id: "t3",
    anchor: "section-overview",
    route: onLevel((subject) => subject.t3Slug),
    unavailable: NO_T3,
    title: "And a T3 is the same screen",
    body:
      "A T3 is the project itself — the work under the area. You have already been through its sections. Coming back is the point: BHAG, area and T3 are three levels of one layout.",
  },
];

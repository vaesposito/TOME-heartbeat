import type { TourStep, TourSubject } from "@/components/tour/tour";

const NO_PROJECT =
  "This step needs a project you can read, and there is not one yet.";

/**
 * Where a project's own page of this walkthrough lives.
 *
 * Every step is about one space: the connectors are its, and the run reads
 * them. A reader who starts the tour from inside a project stays on that
 * project, because the subject is borrowed from the path they are on.
 */
function inProject(path: string): (subject: TourSubject) => string | null {
  return (subject) => (subject.slug ? `/projects/${subject.slug}/tome/${path}` : null);
}

/**
 * Attaching what a space reads, then the run that actually reads it.
 *
 * Connecting a source does not read it. The settings page says so, and the
 * button under the connectors is the way to the page where a run is started.
 * Neither button is pressed: a run rewrites the agent-owned pages, and a
 * walkthrough has to leave the space as it found it.
 */
export const SOURCES_TOUR: readonly TourStep[] = [
  {
    id: "connect",
    anchor: "sources-connect",
    waitingAnchor: "sources-tab",
    hint: "Open Settings, then Sources. That is where a repository, a wiki space or a room is attached.",
    route: inProject("settings?tab=sources"),
    unavailable: NO_PROJECT,
    title: "Connect what this space should read",
    body:
      "Each connector is a system this space is allowed to read: a GitHub repository, a Confluence space, a Webex room. Attaching one saves it here. Nothing is fetched until a run.",
  },
  {
    id: "apply",
    anchor: "sources-run",
    waitingAnchor: "sources-connect",
    hint: "Stay on Sources. Run ingest sits under the connectors, because a connection is only read on the next run.",
    route: inProject("settings?tab=sources"),
    unavailable: NO_PROJECT,
    title: "A connection is read on the next run",
    body:
      "Saving a source does not read it. Run ingest leaves this page for the place a run is started, with these connectors listed above the button that starts it.",
  },
  {
    id: "run",
    anchor: "ingest-run",
    route: inProject("ingest"),
    unavailable: NO_PROJECT,
    title: "Run ingest",
    body:
      "This reads every attached source and rewrites the pages the agent owns. A page pinned as stable is left as you wrote it. The Run ingest button in the header of any page in this space starts the same run without opening this one.",
  },
];

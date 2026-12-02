/**
 * The heartbeat walkthrough, and nothing else.
 *
 * The look, the medal, the streak, and what you can do with a notification.
 * It does not teach the rail, sources, or how a page is saved.
 */

import type { TourStep } from "@/components/tour/tour";

const NO_PROJECT =
  "This step needs a project you can read, and there is not one yet.";

const NO_PAGE =
  "This step needs a wiki page to open, and there is not one to borrow yet.";

function page(subject: { slug: string | null; pagePath: string | null }): string | null {
  if (!subject.slug || !subject.pagePath) return null;
  const path = subject.pagePath.split("/").map(encodeURIComponent).join("/");
  return `/projects/${subject.slug}/tome/wiki/${path}`;
}

export const HEARTBEAT_TOUR: readonly TourStep[] = [
  {
    id: "look",
    anchor: "profile-look",
    title: "Your look stays in the corner",
    body:
      "The portrait and the motto, and nothing else. See more opens the profile, which is where the medal and the streak live.",
  },
  {
    id: "streak",
    anchor: "profile-streak",
    route: () => "/profile",
    title: "A streak is three lights",
    body:
      "Three visits this week draw a trail out of the cube. The sentence under it is the same one the bell can congratulate you with.",
  },
  {
    id: "medal",
    anchor: "profile-medal",
    route: () => "/profile",
    title: "The medal is yours",
    body:
      "Silver is where this prototype signs you in. Gold is the next disc: steward a space, and publish a gist or a standup. The row under it is every tier.",
  },
  {
    id: "bell",
    anchor: "notifications-bell",
    opens: ["notifications-bell"],
    title: "A notification is a sentence",
    body:
      "The page, then who tagged you or what happened, and the space it happened in. Open one to go there.",
  },
  {
    id: "reactions",
    anchor: "notification-reactions",
    opens: ["notifications-bell"],
    title: "Answer it without leaving",
    body:
      "A like means you agree. A heart means it mattered. A rocket means it should travel. Amplify shares it with your pod, Kudos says it was well done, and Ask owner opens Webex.",
  },
  {
    id: "list",
    anchor: "notification-amplify",
    route: () => "/notifications",
    title: "The list is where you share one",
    body:
      "All notifications holds every row. Amplify sends it to your pod, or to the people you pick. Kudos stays with you.",
  },
  {
    id: "author",
    anchor: "page-author",
    route: page,
    unavailable: NO_PAGE,
    title: "Who wrote it sits under the title",
    body:
      "Edited by starts closed. Open it for the motto, the medal, and the spaces they hold — each space is a pictured link.",
  },
  {
    id: "page-reactions",
    anchor: "page-reactions",
    route: page,
    unavailable: NO_PAGE,
    title: "The page takes a reaction too",
    body:
      "Like, insightful, heart, or rocket. Rest on one and it says what it means. They stay in this browser, under the writing.",
  },
  {
    id: "worklogs",
    anchor: "section-worklogs",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/worklogs` : null,
    unavailable: NO_PROJECT,
    title: "Worklogs are one log per person",
    body:
      "What each person on the team has written lately, including someone who has written nothing yet. A name opens their card.",
  },
];

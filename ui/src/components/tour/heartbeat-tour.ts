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
      "Three visits this week are three lights on a path. The sentence under it is the same one the bell can congratulate you with.",
  },
  {
    id: "medal",
    anchor: "profile-medal",
    route: () => "/profile",
    title: "The medal is yours",
    body:
      "Silver is where this prototype signs you in. Gold is the next disc: steward a space, and publish a gist or a standup. A path runs behind the four medals and stops where you are. See who else has this medal, and race one of them over the gates. Arrows jump.",
  },
  {
    id: "role",
    anchor: "profile-role",
    route: () => "/profile",
    title: "A role follows your name",
    body:
      "Write what you do. After you save, it shows beside your name on the overview, on your card, and on your worklog.",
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
    id: "followers",
    anchor: "home-followers",
    route: (subject) => (subject.slug ? `/projects/${subject.slug}/tome` : null),
    unavailable: NO_PROJECT,
    title: "The count stays, the names rest on it",
    body:
      "On the overview, how many people are following stays in the team card. Rest on the count and their names appear. The same two counts, following and viewed, sit on every notification.",
  },
  {
    id: "author",
    anchor: "page-author",
    route: page,
    unavailable: NO_PAGE,
    title: "Who wrote it sits under the title",
    body:
      "Edited by starts closed. Open it for the role, the motto, the medal, and the spaces they hold. Each space is a link.",
  },
  {
    id: "page-reactions",
    anchor: "page-reactions",
    route: page,
    unavailable: NO_PAGE,
    title: "The page takes a reaction too",
    body:
      "Like, heart, or rocket, the same three as on a notification. Rest on one and it says what it means. They stay in this browser, under the writing.",
  },
  {
    id: "impressions",
    anchor: "page-impressions",
    opens: ["page-impressions-toggle"],
    route: page,
    unavailable: NO_PAGE,
    title: "Five impressions, and who they were",
    body:
      "5 impressions sits by Dynamic and Edit, and it stays while you edit. Rest on it for the names. It opens a window with the count, the last few days, and who read the update.",
  },
  {
    id: "worklogs",
    anchor: "section-worklogs",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/worklogs` : null,
    unavailable: NO_PROJECT,
    title: "Worklogs are one log per person",
    body:
      "Each person starts closed: a name, a role, and how much they wrote. Open a row to read the log.",
  },
  {
    id: "webhook",
    anchor: "custom-webhook",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/sources/webhook` : null,
    unavailable: NO_PROJECT,
    title: "A webhook writes a page",
    body:
      "Post the review link to this space's address. TOME creates one page from the content, then the comments.",
  },
  {
    id: "api",
    anchor: "custom-api",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/sources/api` : null,
    unavailable: NO_PROJECT,
    title: "An API reads the same page",
    body:
      "Name the endpoint. What comes back is the link, the content, and the comments, written up as the same page.",
  },
  {
    id: "push-app",
    anchor: "hub-push-app",
    opens: ["hub-mcp"],
    route: () => "/projects",
    title: "Push to the TOME app",
    body:
      "Use TOME opens it. Push-to-TOME is the app for sending work in from outside.",
  },
];

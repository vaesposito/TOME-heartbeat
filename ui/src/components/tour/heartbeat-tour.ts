/**
 * The heartbeat walkthrough, in the order of the four rows.
 *
 * Effortless habit loop, then the social feed, then who is here, then
 * the medal. Each step keeps the control it already had. Kudos, amplify,
 * and Webex are ringed and not pressed: kudos is kept, amplify opens a
 * panel, and Webex leaves for a chat.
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
    id: "worklogs",
    anchor: "section-worklogs",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/worklogs` : null,
    unavailable: NO_PROJECT,
    title: "Quick worklogs",
    body:
      "Each person starts closed: a name, a role, and how much they wrote. Open a row to read the log.",
  },
  {
    id: "push-app",
    anchor: "hub-push-app",
    opens: ["hub-mcp"],
    route: () => "/projects",
    title: "\"Push to TOME\" app",
    body:
      "Use TOME opens it. Push-to-TOME is the app for sending work in from outside.",
  },
  {
    id: "webhook",
    anchor: "custom-webhook",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/sources/webhook` : null,
    unavailable: NO_PROJECT,
    title: "Custom Webhook / API source",
    body:
      "Post the review link to this space's address. TOME creates one page from the content, then the comments.",
  },
  {
    id: "api",
    anchor: "custom-api",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/sources/api` : null,
    unavailable: NO_PROJECT,
    title: "API source",
    body:
      "Name the endpoint. What comes back is the link, the content, and the comments, written up as the same page.",
  },
  {
    id: "kudos",
    anchor: "notification-kudos",
    opens: ["notifications-bell"],
    title: "Kudos",
    body:
      "Kudos says it was well done. The 🙌 stays on the notification, in this browser.",
  },
  {
    id: "amplify",
    anchor: "notification-amplify",
    opens: ["notifications-bell"],
    title: "1 click amplify",
    body:
      "One click shares it with your pod. Amplify opens the people, and you can send it to the whole pod or the ones you pick.",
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
    title: "\"Who has seen\"",
    body:
      "5 impressions sits by Dynamic and Edit, and it stays while you edit. Rest on it for the names. It opens a window with the count, the last few days, and who read the update.",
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
    id: "webex",
    anchor: "notification-webex",
    opens: ["notifications-bell"],
    title: "One click \"ask in webex\"",
    body:
      "One click opens a chat with the owner in Webex.",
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
    id: "author",
    anchor: "page-author",
    route: page,
    unavailable: NO_PAGE,
    title: "Ownership cards",
    body:
      "Edited by starts closed. Open it for the role, the motto, the medal, and the spaces they hold. Each space is a link.",
  },
  {
    id: "medal",
    anchor: "profile-medal",
    route: () => "/profile",
    title: "Medal tiers",
    body:
      "Silver is where this prototype signs you in. Gold is the next disc: steward a space, and publish a gist or a standup. A path runs behind the four medals and stops where you are. See who else has this medal, and race one of them over the gates. Arrows jump.",
  },
  {
    id: "streak",
    anchor: "profile-streak",
    route: () => "/profile",
    title: "Workweek streak",
    body:
      "Three visits this week are three lights on a path. The sentence under it is the same one the bell can congratulate you with.",
  },
  {
    id: "look",
    anchor: "profile-look",
    title: "Avatars",
    body:
      "The portrait in the corner is the one you chose. On the profile, the six looks sit with the motto.",
  },
];

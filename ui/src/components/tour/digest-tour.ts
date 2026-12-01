import type { TourStep } from "@/components/tour/tour";

/** The catalogue's Digest tab, which is where every step of this tour lives. */
const DIGEST = "/projects?tab=digest";

/**
 * What every step after the first needs open.
 *
 * Configure digest replaces the prose with the form. Naming it on each of
 * those steps keeps the form open between them, and the button says how to
 * put the prose back, so leaving the tour returns the reader to the digest.
 */
const OPEN_CONFIG = ["hub-digest-configure"] as const;

const OPEN_IT =
  "Choose Configure digest. The schedule and Webex delivery are on the page it opens.";

/**
 * The digest, then the two settings that decide it: when it is written, and
 * whether it also arrives on Webex.
 *
 * Nothing in the form is pressed. Save would store a schedule the reader
 * did not choose, and Connect Webex leaves for another page.
 */
export const DIGEST_TOUR: readonly TourStep[] = [
  {
    id: "digest",
    anchor: "hub-digest",
    route: () => DIGEST,
    title: "The week, written out",
    body:
      "Digest is the same activity as prose: what moved, what is still open, and what is waiting on a person. Configure digest is where you say what it covers, how often it is written, and whether it also arrives on Webex.",
  },
  {
    id: "topic",
    anchor: "digest-topic",
    waitingAnchor: "hub-digest-configure",
    opens: OPEN_CONFIG,
    hint: OPEN_IT,
    route: () => DIGEST,
    title: "What you want to hear about",
    body:
      "This is the part with no default, because only you can say what the digest should cover. The schedule under it can ship as Monday morning. Save is what keeps a change.",
  },
  {
    id: "schedule",
    anchor: "digest-schedule",
    waitingAnchor: "hub-digest-configure",
    opens: OPEN_CONFIG,
    hint: OPEN_IT,
    route: () => DIGEST,
    title: "How often it is written",
    body:
      "The schedule reads the way you would say it: weekly, on Monday, at 9:00. Daily drops the day. The tour leaves the controls as it found them — changing the schedule is yours to save.",
  },
  {
    id: "webex",
    anchor: "digest-webex",
    waitingAnchor: "hub-digest-configure",
    opens: OPEN_CONFIG,
    hint: OPEN_IT,
    route: () => DIGEST,
    title: "And on Webex, once it is connected",
    body:
      "Send on Webex is where a digest leaves TOME. It stays off until Webex is connected. Connect Webex opens that in a new tab, so the schedule on this page is still here when you come back.",
  },
];

/**
 * What this release changed in the interface.
 *
 * Written as the things a reader can find, in the order they meet them:
 * the overview they land on, the walkthroughs that explain it, then the
 * ways of keeping up and of making something. A `tourId` is the walkthrough
 * that shows that change, when one exists.
 */

export interface WhatsNewItem {
  id: string;
  title: string;
  detail: string;
  /** The walkthrough that demonstrates this, when the library has one. */
  tourId?: string;
}

export interface WhatsNewGroup {
  id: string;
  label: string;
  items: readonly WhatsNewItem[];
}

export const WHATS_NEW: readonly WhatsNewGroup[] = [
  {
    id: "overview",
    label: "Project overview",
    items: [
      {
        id: "layout",
        title: "The overview, paired",
        detail:
          "Description on its own row. At a glance beside Needs attention, Team beside Sources, Milestones beside KPIs, and Related content beside Changed this week.",
      },
      {
        id: "scroll",
        title: "Cards that scroll",
        detail:
          "Each card holds one height and scrolls inside it. Description follows its text. The team and source lines stay pinned while the list moves.",
      },
      {
        id: "links",
        title: "Facts you can open",
        detail:
          "A fact you can follow is underlined. Sources open in a new tab. The others open the place in TOME that owns them. At a glance keeps its line breaks.",
      },
    ],
  },
  {
    id: "tours",
    label: "Walkthroughs",
    items: [
      {
        id: "library",
        title: "A walkthrough library",
        detail:
          "Search first, then shelves: Start here, A project, Pages, and Keeping up. Back is on every step.",
        tourId: "general",
      },
      {
        id: "sections",
        title: "Inside a project",
        detail:
          "What each section of the rail is, then the same rail on a BHAG, an area, and a T3.",
        tourId: "sections",
      },
      {
        id: "sources",
        title: "Connect sources",
        detail:
          "Attach what a space reads, and run an ingest so the space is actually read.",
        tourId: "sources",
      },
      {
        id: "editing",
        title: "Writing a page",
        detail:
          "Page type and the custom prompt come first, then notifications and tagging.",
        tourId: "editing",
      },
      {
        id: "linking",
        title: "Connecting spaces",
        detail: "Connect a page, then stand in the space it reaches.",
        tourId: "linking",
      },
    ],
  },
  {
    id: "keeping-up",
    label: "Keeping up",
    items: [
      {
        id: "notifications",
        title: "Notifications",
        detail:
          "They arrive in the bell. What reaches you is chosen in notification settings.",
        tourId: "notifications",
      },
      {
        id: "digest",
        title: "The digest",
        detail:
          "The week written out, then the schedule and where it can arrive on Webex.",
        tourId: "digest",
      },
      {
        id: "agent",
        title: "The agent and Webex",
        detail:
          "Ask TOME, reach it in Webex, and see where else it is listed.",
        tourId: "agent",
      },
    ],
  },
  {
    id: "making",
    label: "Making something",
    items: [
      {
        id: "create",
        title: "Add project",
        detail: "Name a project and its team, and the new space opens.",
      },
      {
        id: "feedback",
        title: "Send feedback",
        detail:
          "Feedback sits beside Connect via MCP, and says where the note went.",
      },
      {
        id: "kinds",
        title: "Page kinds, explained",
        detail:
          "The kind control says what a stable, dynamic, hidden, or report page is for.",
      },
    ],
  },
];

/** How many updates this release lists. */
export function whatsNewCount(): number {
  return WHATS_NEW.reduce((sum, group) => sum + group.items.length, 0);
}

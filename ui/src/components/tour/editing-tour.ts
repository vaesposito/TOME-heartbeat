import { wikiPageRoute, type TourStep } from "@/components/tour/tour";

const NO_PAGE =
  "This step needs a wiki page to open, and there is not one to borrow yet.";

/**
 * Writing a page, on a page the space already has.
 *
 * Page type first, then the prompts that only exist once the type is
 * dynamic, then who hears about the save, then the tag that connects the
 * page to another space. The tour borrows a page rather than making one, so
 * nothing is left for the reader to delete.
 *
 * The prompts step has to follow the type. A page starts stable, which means
 * it has no prompts to shape until its kind is changed.
 */
export const EDITING_TOUR: readonly TourStep[] = [
  {
    id: "kind",
    anchor: "page-kind",
    opens: ["page-kind"],
    hint: "Open the page. The kind sits in its own row, beside its name.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "What kind of page it is",
    body:
      "A new page is stable: pinned by you, and left alone by every ingest. Dynamic hands it to the agent, which rewrites it each time it reads the sources. Hidden makes it the agent's own memory, which nobody is shown. Choose Dynamic to see what the next step is about.",
  },
  {
    id: "prompts",
    anchor: "custom-prompts",
    // Only a dynamic page has prompts, so the way in is the kind rather than
    // the editor: a stable page is already open and still has nothing here.
    waitingAnchor: "page-kind",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    hint: "Change the kind to Dynamic — only an agent-written page has prompts to shape.",
    title: "The custom prompt that shapes it",
    body:
      "Two prompts, inside the writing area and above the page they govern: the content prompt says what the page should contain, and the source prompt says which of the space's sources the agent should build it from. Change either and the next ingest writes to it.",
  },
  {
    id: "notify",
    anchor: "page-notify",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-notify"],
    hint: "Choose Edit. Notifications appears beside Save, because it is part of saving.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "Who should hear about it",
    body:
      "Tell the people watching the space or keep the save quiet, mark it as needing attention, and tag anyone who should read it with a note saying why. Typing @ in the body tags a person there and the same tag is carried into the save, so you do not have to name them twice.",
  },
  {
    id: "connect",
    anchor: "page-tags",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-tags"],
    hint: "Choose Edit — the space tag sits with the page's own details.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "Tag the space it also belongs to",
    body:
      "A whole-page tag is kept in the page's own details, so it survives an ingest that rewrites the body. The page then shows in that space's related content, and that space's agent can read it. To tag a single paragraph instead, type # in the body and pick the space.",
  },
];

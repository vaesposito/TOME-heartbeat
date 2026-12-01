import { wikiPageRoute, type TourStep } from "@/components/tour/tour";

const NO_PROJECT =
  "This step needs a project you can read, and there is not one yet.";

const NO_PAGE =
  "This step needs a wiki page to open, and there is not one to borrow yet.";

/**
 * Writing a page, from the button that makes one.
 *
 * The tour does not make the page. Every other walkthrough leaves the
 * product exactly as it found it, and a page is the one thing a reader would
 * have to go and delete afterwards — so New page and Write in editor are
 * ringed and asked for rather than pressed. Two hazards fall away with that
 * decision: the dialog has no second press to undo it, so the runner's own
 * putting-back would re-open it and lose the typed name; and the card sits
 * outside the dialog, where a pointer going down on it dismisses the dialog
 * underneath.
 *
 * Everything after that first step is about a page that is already open:
 * connecting it, saying who hears about it, and whose page it is. Those
 * controls are not on the wiki's index, so the steps open a page the space
 * already has rather than waiting on the index for one the reader may not
 * have made. Borrowing an existing page is what leaves nothing to delete.
 *
 * The prompts step comes last because it has to. A new page is stable, which
 * means it has no prompts to shape until its kind is changed, so the step
 * before it is the one about the kind.
 */
export const EDITING_TOUR: readonly TourStep[] = [
  {
    id: "new",
    anchor: "wiki-new-page",
    route: (subject) =>
      subject.slug ? `/projects/${subject.slug}/tome/wiki` : null,
    title: "A page starts with its name",
    body:
      "New page asks for a name and nothing else. Write in editor opens it straight away, with the name as its first heading; Import instead takes a document you already have. Make one now — the rest of this walkthrough is about what you can do to it.",
    unavailable: NO_PROJECT,
  },
  {
    id: "connect",
    anchor: "page-tags",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-tags"],
    hint: "Choose Edit — Connect to a space sits with the page's own details.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "Connect it to a space it also belongs to",
    body:
      "A whole-page connection is kept in the page's own details, so it survives an ingest that rewrites the body. The page then shows in that space's related content, and that space's agent can read it. To connect a single paragraph instead, type # in the body and pick the space.",
  },
  {
    id: "notify",
    anchor: "page-notify",
    waitingAnchor: "page-edit",
    opens: ["page-edit", "page-notify"],
    hint: "Choose Edit. Notifications appears beside Save, because it is part of saving.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "Say who should hear about it",
    body:
      "Tell the people watching the space or keep the save quiet, mark it as needing attention, and tag anyone who should read it with a note saying why. Typing @ in the body tags a person there and the same tag is carried into the save, so you do not have to name them twice.",
  },
  {
    id: "kind",
    anchor: "page-kind",
    opens: ["page-kind"],
    hint: "Open the page. The kind sits in its own row, beside its name.",
    route: wikiPageRoute,
    unavailable: NO_PAGE,
    title: "Whose page it is from here on",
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
    title: "Telling the agent what a dynamic page should say",
    body:
      "Two prompts, inside the writing area and above the page they govern: the content prompt says what the page should contain, and the source prompt says which of the space's sources the agent should build it from. Change either and the next ingest writes to it.",
  },
];

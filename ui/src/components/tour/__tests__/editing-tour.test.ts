/**
 * The walkthrough about writing a page.
 *
 * It opens on a page the space already has, in the order a reader meets the
 * controls: the page type, the prompt that type unlocks, then notifications
 * and the space tag. It never makes a page of its own.
 */

import { EDITING_TOUR } from "../editing-tour";
import { wikiPageRoute, type TourSubject } from "../tour";

const HAS_PROJECT: TourSubject = {
  slug: "example-project",
  pagePath: "charter.md",
  otherSlug: "example-other-project",
};
const NOTHING: TourSubject = { slug: null, pagePath: null, otherSlug: null };

function step(id: string) {
  const found = EDITING_TOUR.find((entry) => entry.id === id);
  if (!found) throw new Error(`no step ${id}`);
  return found;
}

describe("the walkthrough about writing a page", () => {
  it("starts with the page type and the prompt, then notifications and tagging", () => {
    expect(EDITING_TOUR.map((entry) => entry.id)).toEqual([
      "kind",
      "prompts",
      "notify",
      "connect",
    ]);
  });

  it("opens a page the space already has", () => {
    for (const entry of EDITING_TOUR) {
      expect(entry.route).toBe(wikiPageRoute);
      expect(entry.route?.(HAS_PROJECT)).toBe(
        "/projects/example-project/tome/wiki/charter.md",
      );
      expect(entry.route?.(NOTHING)).toBeNull();
      expect(entry.unavailable).toBeTruthy();
    }
  });

  it("never presses the control that makes a page", () => {
    for (const entry of EDITING_TOUR) {
      expect(entry.opens ?? []).not.toContain("wiki-new-page");
    }
  });

  it("says what to do while the control it wants is not there yet", () => {
    expect(step("prompts").waitingAnchor).toBe("page-kind");
    expect(step("prompts").hint).toBeTruthy();
    expect(step("notify").waitingAnchor).toBe("page-edit");
    expect(step("notify").hint).toBeTruthy();
    expect(step("connect").waitingAnchor).toBe("page-edit");
    expect(step("connect").hint).toBeTruthy();
  });

  it("asks for the kind before it asks about the prompts", () => {
    const ids = EDITING_TOUR.map((entry) => entry.id);
    expect(ids.indexOf("kind")).toBeLessThan(ids.indexOf("prompts"));
    expect(ids.indexOf("prompts")).toBeLessThan(ids.indexOf("notify"));
    expect(ids.indexOf("notify")).toBeLessThan(ids.indexOf("connect"));
  });
});

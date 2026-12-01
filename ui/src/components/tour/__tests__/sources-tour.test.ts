/** @jest-environment jsdom */

import { SOURCES_TOUR } from "../sources-tour";
import type { TourSubject } from "../tour";

const HAS_PROJECT: TourSubject = {
  slug: "example-project",
  pagePath: "charter.md",
  otherSlug: null,
};
const NOTHING: TourSubject = { slug: null, pagePath: null, otherSlug: null };

function step(id: string) {
  const found = SOURCES_TOUR.find((entry) => entry.id === id);
  if (!found) throw new Error(`no step ${id}`);
  return found;
}

describe("the connect-sources walkthrough", () => {
  it("attaches the sources and then shows the run", () => {
    expect(SOURCES_TOUR.map((entry) => entry.id)).toEqual([
      "connect",
      "apply",
      "run",
    ]);
  });

  it("keeps the connecting on the space's own Sources settings", () => {
    expect(step("connect").route?.(HAS_PROJECT)).toBe(
      "/projects/example-project/tome/settings?tab=sources",
    );
    expect(step("apply").route?.(HAS_PROJECT)).toBe(
      "/projects/example-project/tome/settings?tab=sources",
    );
  });

  it("finishes on the page where a run is started", () => {
    expect(step("run").route?.(HAS_PROJECT)).toBe(
      "/projects/example-project/tome/ingest",
    );
    expect(step("run").anchor).toBe("ingest-run");
    // A run rewrites pages. The step rings the button and leaves it unpressed.
    expect(step("run").opens).toBeUndefined();
    expect(step("apply").opens).toBeUndefined();
  });

  it("has nowhere to send a reader with no readable project", () => {
    for (const entry of SOURCES_TOUR) {
      expect(entry.route?.(NOTHING)).toBeNull();
      expect(entry.unavailable).toBeTruthy();
    }
  });

  it("points at Sources while the connectors are still loading", () => {
    expect(step("connect").waitingAnchor).toBe("sources-tab");
    expect(step("connect").hint).toBeTruthy();
    expect(step("apply").waitingAnchor).toBe("sources-connect");
    expect(step("apply").hint).toBeTruthy();
  });
});

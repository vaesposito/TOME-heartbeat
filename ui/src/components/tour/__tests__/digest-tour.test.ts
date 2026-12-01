/** @jest-environment jsdom */

import { DIGEST_TOUR } from "../digest-tour";

function step(id: string) {
  const found = DIGEST_TOUR.find((entry) => entry.id === id);
  if (!found) throw new Error(`no step ${id}`);
  return found;
}

describe("the digest walkthrough", () => {
  it("shows the digest, then what it covers, its schedule, and Webex", () => {
    expect(DIGEST_TOUR.map((entry) => entry.id)).toEqual([
      "digest",
      "topic",
      "schedule",
      "webex",
    ]);
  });

  it("stays on the Digest tab", () => {
    for (const entry of DIGEST_TOUR) {
      expect(entry.route?.({ slug: null, pagePath: null, otherSlug: null })).toBe(
        "/projects?tab=digest",
      );
    }
  });

  it("opens the configuration for the schedule and for Webex, and leaves both unpressed", () => {
    expect(step("digest").opens).toBeUndefined();
    expect(step("digest").anchor).toBe("hub-digest");
    for (const id of ["topic", "schedule", "webex"]) {
      expect(step(id).opens).toEqual(["hub-digest-configure"]);
      expect(step(id).waitingAnchor).toBe("hub-digest-configure");
      expect(step(id).hint).toBeTruthy();
    }
    expect(step("schedule").anchor).toBe("digest-schedule");
    expect(step("webex").anchor).toBe("digest-webex");
  });
});

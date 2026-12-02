/** @jest-environment jsdom */

import { SECTIONS_TOUR } from "../sections-tour";
import type { TourSubject } from "../tour";

const PLACED: TourSubject = {
  slug: "build-pipeline",
  pagePath: "charter.md",
  otherSlug: null,
  bhagSlug: "ship-weekly",
  areaSlug: "delivery-platform",
  t3Slug: "build-pipeline",
};
const NOTHING: TourSubject = { slug: null, pagePath: null, otherSlug: null };

function step(id: string) {
  const found = SECTIONS_TOUR.find((entry) => entry.id === id);
  if (!found) throw new Error(`no step ${id}`);
  return found;
}

describe("the in-project walkthrough", () => {
  it("names each section, then the three levels that share them", () => {
    expect(SECTIONS_TOUR.map((entry) => entry.id)).toEqual([
      "overview",
      "wiki",
      "meetings",
      "sources",
      "notes",
      "worklogs",
      "related",
      "settings",
      "bhag",
      "area",
      "t3",
    ]);
  });

  it("reads the sections on the project", () => {
    expect(step("overview").route?.(PLACED)).toBe("/projects/build-pipeline/tome");
    expect(step("wiki").route?.(PLACED)).toBe("/projects/build-pipeline/tome/wiki");
    expect(step("meetings").route?.(PLACED)).toBe(
      "/projects/build-pipeline/tome/meetings",
    );
    expect(step("sources").route?.(PLACED)).toBe(
      "/projects/build-pipeline/tome/sources",
    );
    expect(step("notes").route?.(PLACED)).toBe("/projects/build-pipeline/tome/gists");
    expect(step("worklogs").route?.(PLACED)).toBe(
      "/projects/build-pipeline/tome/worklogs",
    );
    expect(step("related").route?.(PLACED)).toBe(
      "/projects/build-pipeline/tome/related",
    );
    expect(step("settings").route?.(PLACED)).toBe(
      "/projects/build-pipeline/tome/settings",
    );
  });

  it("finishes on the BHAG, the area, and the T3", () => {
    expect(step("bhag").route?.(PLACED)).toBe("/projects/ship-weekly/tome");
    expect(step("area").route?.(PLACED)).toBe("/projects/delivery-platform/tome");
    expect(step("t3").route?.(PLACED)).toBe("/projects/build-pipeline/tome");
    for (const id of ["bhag", "area", "t3"]) {
      expect(step(id).anchor).toBe("section-overview");
    }
  });

  it("says what is missing when the project is not placed", () => {
    const loose: TourSubject = {
      slug: "build-pipeline",
      pagePath: "charter.md",
      otherSlug: null,
    };
    expect(step("bhag").route?.(loose)).toBeNull();
    expect(step("area").route?.(loose)).toBeNull();
    expect(step("t3").route?.(loose)).toBeNull();
    expect(step("overview").route?.(loose)).toBe("/projects/build-pipeline/tome");
    for (const entry of SECTIONS_TOUR) {
      expect(entry.route?.(NOTHING)).toBeNull();
      expect(entry.unavailable).toBeTruthy();
    }
  });
});

import { HEARTBEAT_TOUR } from "../heartbeat-tour";

describe("the heartbeat walkthrough", () => {
  it("walks the heartbeat features and nothing past them", () => {
    expect(HEARTBEAT_TOUR.map((step) => step.id)).toEqual([
      "look",
      "streak",
      "medal",
      "role",
      "save",
      "bell",
      "reactions",
      "list",
      "followers",
      "author",
      "page-reactions",
      "impressions",
      "worklogs",
    ]);
  });

  it("keeps the profile and the list off a project", () => {
    const subject = { slug: null, pagePath: null, otherSlug: null };
    expect(HEARTBEAT_TOUR.find((step) => step.id === "streak")?.route?.(subject)).toBe("/profile");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "list")?.route?.(subject)).toBe(
      "/notifications",
    );
  });
});

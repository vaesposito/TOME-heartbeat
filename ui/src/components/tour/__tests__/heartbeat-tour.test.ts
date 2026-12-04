import { HEARTBEAT_TOUR } from "../heartbeat-tour";

describe("the heartbeat walkthrough", () => {
  it("walks the heartbeat features and nothing past them", () => {
    expect(HEARTBEAT_TOUR.map((step) => step.id)).toEqual([
      "worklogs",
      "push-app",
      "webhook",
      "api",
      "kudos",
      "amplify",
      "page-reactions",
      "impressions",
      "followers",
      "webex",
      "role",
      "author",
      "medal",
      "streak",
      "look",
    ]);
  });

  it("keeps the profile off a project", () => {
    const subject = { slug: null, pagePath: null, otherSlug: null };
    expect(HEARTBEAT_TOUR.find((step) => step.id === "streak")?.route?.(subject)).toBe("/profile");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "push-app")?.route?.(subject)).toBe("/projects");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "webhook")?.route?.(subject)).toBeNull();
    expect(
      HEARTBEAT_TOUR.find((step) => step.id === "api")?.route?.({
        ...subject,
        slug: "build-pipeline",
      }),
    ).toBe("/projects/build-pipeline/tome/sources/api");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "push-app")?.opens).toEqual(["hub-mcp"]);
  });
});

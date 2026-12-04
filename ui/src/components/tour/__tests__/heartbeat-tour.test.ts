import { HEARTBEAT_TOUR } from "../heartbeat-tour";

describe("the heartbeat walkthrough", () => {
  it("walks the heartbeat features and nothing past them", () => {
    expect(HEARTBEAT_TOUR.map((step) => step.id)).toEqual([
      "worklogs",
      "push-app",
      "webhook",
      "amplify",
      "page-reactions",
      "impressions",
      "role",
      "author",
      "medal",
      "easter-egg",
      "streak",
      "look",
    ]);
  });

  it("keeps the profile off a project", () => {
    const subject = { slug: null, pagePath: null, otherSlug: null };
    expect(HEARTBEAT_TOUR.find((step) => step.id === "streak")?.route?.(subject)).toBe("/profile");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "push-app")?.route?.(subject)).toBe("/projects");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "webhook")?.route?.(subject)).toBeNull();
    expect(HEARTBEAT_TOUR.find((step) => step.id === "push-app")?.opens).toEqual(["hub-mcp"]);
    expect(HEARTBEAT_TOUR.find((step) => step.id === "amplify")?.title).toBe(
      "Kudos, 1 click amplify, chat on Webex",
    );
    expect(HEARTBEAT_TOUR.find((step) => step.id === "amplify")?.anchor).toBe("notification-actions");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "easter-egg")?.route?.(subject)).toBe("/profile");
    expect(HEARTBEAT_TOUR.find((step) => step.id === "easter-egg")?.opens).toEqual([
      "medal-company",
      "medal-race",
    ]);
    expect(HEARTBEAT_TOUR.find((step) => step.id === "easter-egg")?.title).toBe("Easter egg");
  });
});

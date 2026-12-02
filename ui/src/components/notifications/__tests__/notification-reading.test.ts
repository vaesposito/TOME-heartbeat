import { notificationReading } from "@/components/notifications/notification-presentation";

const WHEN = "2026-03-02T09:00:00.000Z";

describe("how a notification reads", () => {
  it("reads a tag as who, when, the page, and the start of the message", () => {
    const reading = notificationReading({
      title: "Jordan Bell tagged you on What goes into a cache key",
      message: "Worth saying here that vendored dependencies are the open question.",
      created_at: WHEN,
      reference: "decisions/cache-key.md",
      actor_name: "Jordan Bell",
      entity_title: "Build pipeline",
      mentioned: true,
      category: "decision",
    });

    expect(reading.kind).toBe("tagged");
    expect(reading.space).toBe("Build pipeline");
    expect(reading.who).toBe("Jordan Bell");
    expect(reading.when).not.toBe("");
    expect(reading.page).toBe("Jordan Bell tagged you on What goes into a cache key");
    expect(reading.where).toBe("");
    expect(reading.happened).toBe("");
    expect(reading.note).toMatch(/^Worth saying here/);
  });

  it("reads an important row as the space, when, where, the page, and what happened", () => {
    const reading = notificationReading({
      title: "Vendored dependencies are not reproducible",
      message: "Still without an owner.",
      created_at: WHEN,
      severity: "warning",
      reference: "decisions/cache-key.md",
      entity_title: "Build pipeline",
      needs_attention: true,
      event_label: "Open 3 days",
      category: "risk",
    });

    expect(reading.kind).toBe("important");
    expect(reading.who).toBe("");
    expect(reading.note).toBe("Still without an owner.");
    expect(reading.space).toBe("Build pipeline");
    expect(reading.where).toBe("decisions/cache-key.md");
    expect(reading.page).toBe("Vendored dependencies are not reproducible");
    expect(reading.happened).toBe("Update");
  });

  it("reads everything else as followed, and calls an error an error", () => {
    const followed = notificationReading({
      title: "Overview was rewritten",
      created_at: WHEN,
      entity_title: "Build pipeline",
      action: "updated",
      category: "status_update",
    });
    expect(followed.kind).toBe("followed");
    expect(followed.happened).toBe("Update");

    const failed = notificationReading({
      title: "Chat Runtime is unavailable",
      created_at: WHEN,
      severity: "error",
      category: "platform_health",
    });
    expect(failed.kind).toBe("important");
    expect(failed.happened).toBe("Error");
    expect(failed.page).toBe("Chat Runtime is unavailable");
  });

  it("reads a streak and an impressions count as play", () => {
    const streak = notificationReading({
      title: "Your streak",
      message:
        "Congratulations, you used TOME 3 times this week, you're on a streak! See how to get your status to Gold",
      created_at: WHEN,
      entity_title: "Build pipeline",
      category: "status_update",
    });
    expect(streak.kind).toBe("play");

    const impressions = notificationReading({
      title: "Overview",
      message: "Your update got 5 impressions. Learn more",
      created_at: WHEN,
      entity_title: "Build pipeline",
      category: "status_update",
    });
    expect(impressions.kind).toBe("play");
  });
});

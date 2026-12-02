/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";

import { NotificationFacts, notificationChrome } from "../NotificationFacts";

const WHEN = "2026-03-02T09:00:00.000Z";

describe("a notification row", () => {
  it("labels the same facts, in the same order, for each kind", () => {
    const { rerender } = render(
      <NotificationFacts
        notification={{
          title: "What goes into a cache key",
          message: "Can you take it?",
          created_at: WHEN,
          actor_name: "Jordan Bell",
          entity_title: "Build pipeline",
          mentioned: true,
          category: "decision",
        }}
      />,
    );

    expect(screen.getByText("What goes into a cache key")).toBeInTheDocument();
    expect(screen.getByText("Jordan Bell tagged you in Build pipeline")).toBeInTheDocument();
    expect(screen.getByText("Can you take it?")).toBeInTheDocument();

    rerender(
      <NotificationFacts
        notification={{
          title: "Overview was rewritten",
          message:
            "The cache now answers about two thirds of all steps; median build time is down to four minutes.",
          created_at: WHEN,
          reference: "overview.md",
          entity_title: "Build pipeline",
          action: "updated",
          category: "status_update",
        }}
      />,
    );

    expect(screen.getByText("Overview was rewritten")).toBeInTheDocument();
    expect(screen.getByText("Update in Build pipeline")).toBeInTheDocument();
    expect(screen.getByText(/two thirds of all steps/)).toBeInTheDocument();
  });

  it("keeps Learn more with the impressions sentence", () => {
    render(
      <NotificationFacts
        notification={{
          title: "Overview",
          message: "Your update got 5 impressions. Learn more",
          created_at: WHEN,
          reference: "overview.md",
          entity_title: "Build pipeline",
          action: "updated",
          category: "status_update",
        }}
      />,
    );

    expect(screen.getByText(/Your update got 5 impressions/)).toBeInTheDocument();
    expect(screen.getByText("Learn more")).toBeInTheDocument();
  });

  it("keeps the way to Gold with the streak", () => {
    render(
      <NotificationFacts
        notification={{
          title: "Your streak",
          message:
            "Congratulations, you used TOME 3 times this week, you're on a streak! See how to get your status to Gold",
          created_at: "2026-12-02T10:00:00.000Z",
          entity_title: "Build pipeline",
          action: "updated",
          category: "status_update",
        }}
      />,
    );

    expect(screen.getByText(/you're on a streak!/)).toBeInTheDocument();
    expect(screen.getByText("See how to get your status to Gold")).toBeInTheDocument();
    expect(screen.getByText("Play")).toBeInTheDocument();
  });

  it("marks a tag and an important row, and leaves a followed row unmarked", () => {
    const { rerender } = render(
      <NotificationFacts
        notification={{
          title: "What goes into a cache key",
          message: "Can you take it?",
          created_at: WHEN,
          actor_name: "Jordan Bell",
          entity_title: "Build pipeline",
          mentioned: true,
          category: "decision",
        }}
      />,
    );
    expect(screen.getByText("Tagged")).toBeInTheDocument();

    rerender(
      <NotificationFacts
        notification={{
          title: "Chat Runtime is unavailable",
          created_at: WHEN,
          severity: "error",
          category: "platform_health",
        }}
      />,
    );
    expect(screen.getByText("Important")).toBeInTheDocument();

    rerender(
      <NotificationFacts
        notification={{
          title: "Overview was rewritten",
          created_at: WHEN,
          entity_title: "Build pipeline",
          action: "updated",
          category: "status_update",
        }}
      />,
    );
    expect(screen.queryByText("Play")).not.toBeInTheDocument();
    expect(screen.queryByText("Important")).not.toBeInTheDocument();
    expect(screen.queryByText("Tagged")).not.toBeInTheDocument();
  });

  it("marks a kind with an edge and leaves the row background alone", () => {
    expect(notificationChrome("important")?.row).toBe("border-l-2 border-l-destructive");
    expect(notificationChrome("tagged")?.row).toBe("border-l-2 border-l-primary");
    expect(notificationChrome("play")?.row).toBe("border-l-2 border-l-[#E6B84E]");
    expect(notificationChrome("followed")).toBeNull();
  });
});

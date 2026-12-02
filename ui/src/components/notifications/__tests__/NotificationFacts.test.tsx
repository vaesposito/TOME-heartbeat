/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";

import { NotificationFacts } from "../NotificationFacts";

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

    expect(screen.getByText("Tagged · Build pipeline")).toBeInTheDocument();
    expect(screen.getByText("Who").compareDocumentPosition(screen.getByText("Page"))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByText("Jordan Bell")).toBeInTheDocument();
    expect(screen.getByText("Can you take it?")).toBeInTheDocument();

    rerender(
      <NotificationFacts
        notification={{
          title: "Overview was rewritten",
          created_at: WHEN,
          reference: "overview.md",
          entity_title: "Build pipeline",
          action: "updated",
          category: "status_update",
        }}
      />,
    );

    expect(screen.getByText("Followed · Build pipeline")).toBeInTheDocument();
    expect(screen.getByText("Where").compareDocumentPosition(screen.getByText("Page"))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByText("Page").compareDocumentPosition(screen.getByText("What"))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getByText("overview.md")).toBeInTheDocument();
    expect(screen.getByText("Update")).toBeInTheDocument();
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
  });
});

/**
 * @jest-environment jsdom
 *
 * The catalogue's welcome band offers Send feedback next to Use TOME:
 * both at the band's one size, and the feedback button opening the product
 * feedback dialog TOME already has rather than a second path of its own.
 */

import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";

import { UseTomeMenu } from "../McpConnectDialog";
import { TomeProductFeedback } from "../TomeProductFeedback";

jest.mock("@/lib/config", () => ({
  getConfig: (key: string) => {
    switch (key) {
      case "reportProblemEnabled":
      case "ticketEnabled":
        return true;
      case "githubTicketRepo":
        return "example-org/example-repo";
      default:
        return null;
    }
  },
}));

jest.mock("@/components/ui/toast", () => ({
  useToast: () => ({ toast: jest.fn() }),
}));

jest.mock("next-auth/react", () => ({
  useSession: () => ({
    data: {
      user: { email: "test-user@example.com" },
      accessToken: "test-token",
    },
  }),
}));

jest.mock("next/navigation", () => ({
  usePathname: () => "/projects",
}));

/** The pair as the welcome band renders it, in the band's own row. */
function WelcomeBandActions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <UseTomeMenu />
      <TomeProductFeedback variant="link" />
    </div>
  );
}

describe("TOME welcome band feedback action", () => {
  it("stands beside Use TOME at the band's size", () => {
    render(<WelcomeBandActions />);

    const mcp = screen.getByRole("button", { name: /use tome/i });
    const feedback = screen.getByRole("button", { name: /send feedback/i });

    // The menu wraps its own button, so the row is that wrapper's parent.
    expect(feedback.parentElement).toBe(mcp.parentElement?.parentElement);
    // Ahead of it, which is what leaves connecting an agent against the tour
    // at the end of the row.
    expect(mcp.compareDocumentPosition(feedback)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    for (const shape of ["h-9", "gap-1.5", "rounded-lg", "px-3", "text-sm"]) {
      expect(mcp).toHaveClass(shape);
      expect(feedback).toHaveClass(shape);
    }
  });

  it("opens the product feedback dialog TOME already has", () => {
    render(<WelcomeBandActions />);

    fireEvent.click(screen.getByRole("button", { name: /send feedback/i }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("Provide Feedback");
    expect(
      screen.getByRole("button", { name: /submit github issue/i }),
    ).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

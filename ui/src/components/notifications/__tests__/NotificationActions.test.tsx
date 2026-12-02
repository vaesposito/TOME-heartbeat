/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { NotificationActions } from "../NotificationActions";
import type { InAppNotificationView } from "@/types/in-app-notification";

const ROW = {
  id: "n1",
  title: "Overview",
  message: "",
  severity: "info",
  category: "status_update",
  created_at: "2026-12-02T10:00:00.000Z",
  read: false,
  entity_slug: "build-pipeline",
  entity_title: "Build pipeline",
  actor_name: "Avery Quinn",
  needs_attention: false,
  mentioned: false,
  dismissed: false,
  following: true,
} as InAppNotificationView;

describe("notification sharing", () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: { members: [{ name: "Jordan Bell", email: "jordan.bell@example.com" }] } }),
    }) as unknown as typeof fetch;
  });

  it("can amplify to the whole pod or ask the owner in Webex", async () => {
    const open = jest.spyOn(window, "open").mockImplementation(() => null);
    render(<NotificationActions notification={ROW} />);

    fireEvent.click(screen.getByRole("button", { name: /Amplify to My Pod/ }));
    expect(screen.getByText("The whole pod")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Choose people" }));
    fireEvent.click(await screen.findByRole("checkbox", { name: "Jordan Bell" }));
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    expect(screen.getByText("Shared with Jordan Bell")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Ask owner in Webex/ }));
    expect(screen.getByText("Ask Avery Quinn in Webex")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Kudos/ }));
    expect(screen.getByRole("button", { name: /Kudos sent/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open Webex" }));
    expect(open).toHaveBeenCalledWith("https://web.webex.com/", "_blank", "noopener,noreferrer");
    open.mockRestore();
  });
});

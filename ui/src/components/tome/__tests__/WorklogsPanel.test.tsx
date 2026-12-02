/** @jest-environment jsdom */

/**
 * Worklogs are the team, one log each. A person with nothing written still
 * has a section, which is what makes it a roster rather than a feed.
 */

import { fireEvent, render, screen } from "@testing-library/react";

import { WorklogsPanel } from "../WorklogsPanel";

function answer(members: unknown) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ data: { members } }),
  }) as unknown as typeof fetch;
}

describe("worklogs", () => {
  it("gives every team member their own log", async () => {
    answer([
      {
        name: "Avery Quinn",
        email: "avery.quinn@example.com",
        role: "owner",
        entries: [
          { id: "1", at: "2026-11-30T09:00:00.000Z", title: "Wrote up the gateway decision", detail: "Settled." },
        ],
      },
      {
        name: "Sam Okafor",
        email: "sam.okafor@example.com",
        role: "member",
        entries: [],
      },
    ]);

    render(<WorklogsPanel slug="build-pipeline" />);

    expect(await screen.findByRole("button", { name: /Avery Quinn/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sam Okafor/ })).toBeInTheDocument();
    expect(screen.queryByText("Wrote up the gateway decision")).not.toBeInTheDocument();
    expect(screen.queryByText("Nothing written yet.")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Avery Quinn/ }));
    expect(screen.getByRole("button", { name: /Avery Quinn/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Wrote up the gateway decision")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Sam Okafor/ }));
    expect(screen.getByText("Nothing written yet.")).toBeInTheDocument();
  });
});

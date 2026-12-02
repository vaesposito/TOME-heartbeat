/** @jest-environment jsdom */

/**
 * Worklogs are the team, one log each. A person with nothing written still
 * has a section, which is what makes it a roster rather than a feed.
 */

import { render, screen } from "@testing-library/react";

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

    expect(await screen.findByText("Avery Quinn")).toBeInTheDocument();
    expect(screen.getByText("Owner")).toBeInTheDocument();
    expect(screen.getByText("Wrote up the gateway decision")).toBeInTheDocument();
    expect(screen.getByText("Sam Okafor")).toBeInTheDocument();
    expect(screen.getByText("Nothing written yet.")).toBeInTheDocument();
  });
});

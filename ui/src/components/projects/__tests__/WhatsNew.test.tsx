/** @jest-environment jsdom */

/**
 * The release section: every update is listed, a search narrows them, and
 * an update that has a walkthrough starts that walkthrough.
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { WhatsNew } from "../WhatsNew";
import { WHATS_NEW } from "../whats-new";
import { TOUR_START_EVENT } from "@/components/tour/tour";

function listenForStart() {
  const started: (string | null)[] = [];
  window.addEventListener(TOUR_START_EVENT, (event) => {
    started.push((event as CustomEvent<{ id?: string }>).detail?.id ?? null);
  });
  return started;
}

describe("What's new", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("lists every update in this release", () => {
    render(<WhatsNew />);

    expect(screen.getByRole("heading", { name: "UI updates and new features" })).toBeInTheDocument();
    for (const group of WHATS_NEW) {
      expect(screen.getByRole("heading", { name: group.label })).toBeInTheDocument();
      for (const item of group.items) {
        expect(screen.getByText(item.title)).toBeInTheDocument();
        expect(screen.getByText(item.detail)).toBeInTheDocument();
      }
    }
  });

  it("narrows the list from the search", async () => {
    const user = userEvent.setup();
    render(<WhatsNew />);

    await user.type(screen.getByRole("searchbox", { name: "Search updates" }), "webex");

    expect(screen.getByText("The agent and Webex")).toBeInTheDocument();
    expect(screen.queryByText("Add project")).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Project overview" })).not.toBeInTheDocument();
  });

  it("says when nothing matches", async () => {
    const user = userEvent.setup();
    render(<WhatsNew />);

    await user.type(screen.getByRole("searchbox", { name: "Search updates" }), "zzzz");

    expect(screen.getByText("No update matches that.")).toBeInTheDocument();
  });

  it("starts the walkthrough an update points at", async () => {
    const user = userEvent.setup();
    const started = listenForStart();
    const onStart = jest.fn();
    render(<WhatsNew onStart={onStart} />);

    await user.click(screen.getByRole("button", { name: "Show me Inside a project" }));

    expect(onStart).toHaveBeenCalledTimes(1);
    expect(started).toEqual(["sections"]);
  });

  it("collapses the list", async () => {
    const user = userEvent.setup();
    render(<WhatsNew />);

    await user.click(screen.getByRole("button", { name: "Collapse what's new" }));

    expect(screen.queryByRole("heading", { name: "UI updates and new features" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Expand what's new" })).toBeInTheDocument();
  });
});

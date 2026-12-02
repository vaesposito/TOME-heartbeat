/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { ContentReactions } from "../ContentReactions";

describe("reactions on a page or a note", () => {
  it("offers like, insightful, heart, and rocket", () => {
    render(<ContentReactions target="page:build-pipeline:overview.md" />);

    const like = screen.getByRole("button", { name: /Like/ });
    expect(screen.getByRole("button", { name: /Insightful/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Heart/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Rocket/ })).toBeInTheDocument();

    fireEvent.click(like);
    expect(like).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(like);
    expect(like).toHaveAttribute("aria-pressed", "false");
  });
});

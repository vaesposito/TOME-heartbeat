/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { ContentReactions } from "../ContentReactions";

describe("reactions on a page or a note", () => {
  it("offers the four responses and keeps a note", () => {
    render(<ContentReactions target="page:build-pipeline:overview.md" />);

    expect(screen.getByRole("button", { name: /Insightful/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Saved Me Time/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Appreciation/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Notes/ }));
    fireEvent.change(screen.getByLabelText("Note"), { target: { value: "Worth keeping" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByText("Worth keeping")).toBeInTheDocument();
  });
});

/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { AudienceCounts } from "../AudienceCounts";

describe("the counts on a notification", () => {
  it("keeps following and viewed on the row, and names them on rest", () => {
    render(<AudienceCounts />);

    expect(screen.getByText("6 following")).toBeInTheDocument();
    expect(screen.getByText("5 viewed")).toBeInTheDocument();

    fireEvent.focus(screen.getByText("6 following"));
    fireEvent.focus(screen.getByText("5 viewed"));
    const tips = screen.getAllByRole("tooltip").map((tip) => tip.textContent ?? "");
    expect(tips.some((text) => text.includes("Casey Lind"))).toBe(true);
    expect(tips.some((text) => text.includes("Jordan Bell") && !text.includes("Casey Lind"))).toBe(true);
  });
});

/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { NotificationReactions } from "../NotificationReactions";

describe("reactions under a notification", () => {
  it("explains a like, a heart, and a rocket", () => {
    render(<NotificationReactions id="n1" />);

    expect(screen.getByRole("button", { name: /Useful\. You agree with this/ })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Appreciation\. This mattered to you/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Send it further\. This should travel/ }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Like/ }));
    expect(screen.getByRole("button", { name: /Like/ })).toHaveAttribute("aria-pressed", "true");
  });
});

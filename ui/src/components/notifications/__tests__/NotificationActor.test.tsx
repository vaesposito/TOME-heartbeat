/** @jest-environment jsdom */

import { render, screen } from "@testing-library/react";

import { NotificationActor } from "../NotificationActor";

describe("a portrait on a notification", () => {
  it("names the person and not the portrait", () => {
    render(<NotificationActor name="Jordan Bell" />);

    expect(screen.getByLabelText("Jordan Bell").querySelector("svg")).toBeTruthy();
    expect(screen.queryByText("Mask")).not.toBeInTheDocument();
  });

  it("stays off a notice that has no person", () => {
    const { container } = render(<NotificationActor name="TOME" />);

    expect(container).toBeEmptyDOMElement();
  });
});

/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { ProfileView } from "../ProfileView";
import { readWelcome, WELCOME_KEY } from "../welcome";

describe("the profile", () => {
  beforeEach(() => {
    window.localStorage.removeItem(WELCOME_KEY);
  });

  it("keeps a role until Save", () => {
    render(<ProfileView />);

    const save = screen.getByRole("button", { name: "Save" });
    expect(save).toBeDisabled();

    fireEvent.change(screen.getByLabelText("Role"), { target: { value: "Build lead" } });
    expect(readWelcome()).toBeNull();
    expect(save).toBeEnabled();

    fireEvent.click(save);
    expect(readWelcome()?.role).toBe("Build lead");
    expect(save).toBeDisabled();
  });

  it("opens the others on this medal, and a race against one of them", () => {
    render(<ProfileView />);

    fireEvent.click(screen.getByRole("button", { name: "See who else has Silver" }));

    expect(screen.getByText(/Priya Raman/)).toHaveTextContent("Priya Raman · Owner");
    expect(screen.queryByText("Sam Okafor")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Race Priya Raman" }));
    expect(screen.getByRole("dialog", { name: "Race Priya Raman" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Jump" })).toBeInTheDocument();
    for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
      fireEvent.keyDown(window, { key });
    }
    expect(screen.getByRole("dialog", { name: "Race Priya Raman" })).toBeInTheDocument();
  });
});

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
});

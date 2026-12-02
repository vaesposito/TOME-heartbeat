/** @jest-environment jsdom */

/**
 * The catalogue's greeting. Avatar and motto can both be skipped, and the
 * two buttons are the only ways on.
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { WelcomeModal } from "../WelcomeModal";
import { WELCOME_AVATARS } from "../welcome";

describe("the welcome", () => {
  it("offers an avatar, a motto, and the two ways in", () => {
    render(<WelcomeModal open onFirstTime={jest.fn()} onEnter={jest.fn()} />);

    expect(screen.getByRole("heading", { name: "Welcome to TOME" })).toBeInTheDocument();
    expect(screen.getByLabelText("Motto")).toBeInTheDocument();
    expect(screen.getByLabelText("Role")).toBeInTheDocument();
    for (const avatar of WELCOME_AVATARS) {
      expect(screen.getByRole("button", { name: avatar.name })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    }
    expect(screen.getByRole("button", { name: "1st time flow" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go to TOME" })).toBeInTheDocument();
  });

  it("goes into TOME with nothing chosen", async () => {
    const user = userEvent.setup();
    const onEnter = jest.fn();
    render(<WelcomeModal open onFirstTime={jest.fn()} onEnter={onEnter} />);

    await user.click(screen.getByRole("button", { name: "Go to TOME" }));

    expect(onEnter).toHaveBeenCalledWith({ avatar: null, motto: "", role: "", photo: null });
  });

  it("carries the avatar and motto into the first-time flow", async () => {
    const user = userEvent.setup();
    const onFirstTime = jest.fn();
    render(<WelcomeModal open onFirstTime={onFirstTime} onEnter={jest.fn()} />);

    await user.click(screen.getByRole("button", { name: "Lantern" }));
    await user.type(screen.getByLabelText("Motto"), "Keep the week short");
    await user.click(screen.getByRole("button", { name: "1st time flow" }));

    expect(onFirstTime).toHaveBeenCalledWith({
      avatar: "rune",
      motto: "Keep the week short",
      role: "",
      photo: null,
    });
  });
});

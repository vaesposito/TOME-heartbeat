/** @jest-environment jsdom */

import { fireEvent, render, screen } from "@testing-library/react";

import { creditFor } from "../people";
import { UserCardButton } from "../UserCard";
import { saveWelcome, WELCOME_KEY } from "@/components/projects/welcome";

describe("a person's card", () => {
  it("credits the editor, and the owner when the agent wrote the page", () => {
    const edited = creditFor("avery.quinn@example.com", "build-pipeline");
    expect(edited?.label).toBe("Edited by");
    expect(edited?.person.motto).toBe("Ship the week in front of you");
    expect(edited?.person.lastContent).toBe("Wrote up the gateway decision");
    expect(edited?.person.roles.some((role) => role.space === "Build pipeline" && role.role === "Owner")).toBe(true);

    const owned = creditFor("tome-agent", "release-notes");
    expect(owned?.label).toBe("Owner");
    expect(owned?.person.name).toBe("Priya Raman");
  });

  it("opens the card from the person's name", () => {
    render(<UserCardButton handle="Jordan Bell">Jordan Bell</UserCardButton>);
    fireEvent.click(screen.getByRole("button", { name: "Jordan Bell" }));
    expect(screen.getByText("The quiet ones need a name")).toBeInTheDocument();
    expect(screen.getByText(/Noted the quiet onboarding project/)).toBeInTheDocument();
    expect(screen.getByText(/Incident response/)).toBeInTheDocument();
  });

  it("shows the role the reader wrote, beside their name", () => {
    window.localStorage.removeItem(WELCOME_KEY);
    saveWelcome({ avatar: "rune", motto: "Ship it", role: "Build lead" });
    render(<UserCardButton handle="Avery Quinn">Avery Quinn</UserCardButton>);
    fireEvent.click(screen.getByRole("button", { name: "Avery Quinn" }));
    expect(screen.getByText(/Build lead/)).toBeInTheDocument();
  });
});

/**
 * @jest-environment jsdom
 */

import { safePhoto, saveWelcome, readWelcome, WELCOME_KEY } from "../welcome";

describe("a welcome picture", () => {
  it("keeps a small JPEG and drops anything else", () => {
    const jpeg = `data:image/jpeg;base64,${"A".repeat(40)}==`;
    expect(safePhoto(jpeg)).toBe(jpeg);
    expect(safePhoto("data:image/svg+xml;base64,PHN2Zy8+")).toBeNull();
    expect(safePhoto(`data:image/jpeg;base64,${"A".repeat(20_000)}`)).toBeNull();
  });

  it("forgets an upload that is not a picture we made", () => {
    window.localStorage.setItem(
      WELCOME_KEY,
      JSON.stringify({ seen: true, avatar: "upload", motto: "", photo: "https://example.com/a.png" }),
    );
    expect(readWelcome()?.avatar).toBeNull();

    saveWelcome({ avatar: "rune", motto: "Short", role: "Build lead" });
    expect(readWelcome()).toMatchObject({
      avatar: "rune",
      motto: "Short",
      role: "Build lead",
      photo: null,
    });

    saveWelcome({ avatar: "rune", motto: "Short", role: "  Lead\u0000 with a very long title that should not survive intact at all" });
    const role = readWelcome()?.role ?? "";
    expect(role.length).toBeLessThanOrEqual(40);
    expect(role.startsWith("Lead with a very long title")).toBe(true);
    expect(role.includes("\u0000")).toBe(false);
  });
});

/**
 * The greeting a reader meets once, on the catalogue.
 *
 * Kept in this browser only. An avatar id is one of the set drawn here, and
 * a motto is a short line of their own. Nothing is sent anywhere.
 */

export const WELCOME_KEY = "tome.welcome";

export const MOTTO_MAX = 80;

export interface WelcomeAvatar {
  id: string;
  name: string;
  skin: string;
  hair: string;
  cloth: string;
  ground: string;
  /** Which hair shape to draw. */
  hairStyle: "crop" | "long" | "bun" | "curls" | "bangs" | "side";
}

export const WELCOME_AVATARS: readonly WelcomeAvatar[] = [
  { id: "lumen", name: "Lumen", skin: "#F3C7A6", hair: "#E7A04A", cloth: "#F2D48A", ground: "#F8E7C4", hairStyle: "crop" },
  { id: "iris", name: "Iris", skin: "#E7B89A", hair: "#6C4AB6", cloth: "#C4B0E8", ground: "#E6DCF6", hairStyle: "long" },
  { id: "moss", name: "Moss", skin: "#E8C3A4", hair: "#3E7A62", cloth: "#8FCBB0", ground: "#D7EFE4", hairStyle: "bun" },
  { id: "coral", name: "Coral", skin: "#F0C0AE", hair: "#D46A78", cloth: "#F3A8B4", ground: "#FBE0E4", hairStyle: "curls" },
  { id: "tide", name: "Tide", skin: "#D9A882", hair: "#2F6F8F", cloth: "#7EB6D4", ground: "#D4EAF4", hairStyle: "bangs" },
  { id: "dusk", name: "Dusk", skin: "#C9896A", hair: "#3A3158", cloth: "#8E86B8", ground: "#E0DCEC", hairStyle: "side" },
];

export interface WelcomeProfile {
  avatar: string | null;
  motto: string;
}

function cleanMotto(value: string): string {
  return value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, MOTTO_MAX);
}

function knownAvatar(id: unknown): string | null {
  return typeof id === "string" && WELCOME_AVATARS.some((avatar) => avatar.id === id)
    ? id
    : null;
}

/** What this browser already chose, or null if the greeting has not been answered. */
export function readWelcome(): WelcomeProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WELCOME_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as { seen?: unknown; avatar?: unknown; motto?: unknown };
    if (record.seen !== true) return null;
    return {
      avatar: knownAvatar(record.avatar),
      motto: typeof record.motto === "string" ? cleanMotto(record.motto) : "",
    };
  } catch {
    return null;
  }
}

/** Remember the greeting, including a visit where both choices were left empty. */
export function saveWelcome(profile: WelcomeProfile): void {
  if (typeof window === "undefined") return;
  const kept = {
    seen: true,
    avatar: knownAvatar(profile.avatar),
    motto: cleanMotto(profile.motto),
  };
  try {
    window.localStorage.setItem(WELCOME_KEY, JSON.stringify(kept));
  } catch {
    // A window that refuses storage still lets the reader in for this visit.
  }
}

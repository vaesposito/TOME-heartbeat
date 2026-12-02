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
  /** Animals and caped animals, which is the whole of the set. */
  kind: "animal" | "hero";
}

export const WELCOME_AVATARS: readonly WelcomeAvatar[] = [
  { id: "nibbles", name: "Nibbles", kind: "animal" },
  { id: "hoot", name: "Hoot", kind: "animal" },
  { id: "capy", name: "Capy", kind: "animal" },
  { id: "paws", name: "Captain Paws", kind: "hero" },
  { id: "bandit", name: "Bandit", kind: "hero" },
  { id: "toad", name: "Thunder Toad", kind: "hero" },
];

/** A picture the reader supplied, redrawn by us as a small JPEG. */
export const UPLOAD_AVATAR = "upload";

const PHOTO_PREFIX = "data:image/jpeg;base64,";
const PHOTO_MAX = 12_000;

export interface WelcomeProfile {
  avatar: string | null;
  motto: string;
  photo?: string | null;
}

export const WELCOME_EVENT = "tome-welcome";

function cleanMotto(value: string): string {
  return value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, MOTTO_MAX);
}

/** A JPEG we produced, and nothing else: no SVG, no remote address. */
export function safePhoto(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith(PHOTO_PREFIX)) return null;
  if (value.length > PHOTO_MAX) return null;
  const body = value.slice(PHOTO_PREFIX.length);
  return /^[A-Za-z0-9+/]+={0,2}$/.test(body) ? value : null;
}

function knownAvatar(id: unknown): string | null {
  if (id === UPLOAD_AVATAR) return UPLOAD_AVATAR;
  return typeof id === "string" && WELCOME_AVATARS.some((avatar) => avatar.id === id)
    ? id
    : null;
}

export function avatarName(id: string | null): string {
  if (id === UPLOAD_AVATAR) return "You";
  return WELCOME_AVATARS.find((avatar) => avatar.id === id)?.name ?? "";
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
    const avatar = knownAvatar(record.avatar);
    const photo = avatar === UPLOAD_AVATAR ? safePhoto((record as { photo?: unknown }).photo) : null;
    return {
      avatar: avatar === UPLOAD_AVATAR && !photo ? null : avatar,
      motto: typeof record.motto === "string" ? cleanMotto(record.motto) : "",
      photo,
    };
  } catch {
    return null;
  }
}

/** Remember the greeting, including a visit where both choices were left empty. */
export function saveWelcome(profile: WelcomeProfile): void {
  if (typeof window === "undefined") return;
  const avatar = knownAvatar(profile.avatar);
  const photo = avatar === UPLOAD_AVATAR ? safePhoto(profile.photo) : null;
  const kept = {
    seen: true,
    avatar: avatar === UPLOAD_AVATAR && !photo ? null : avatar,
    motto: cleanMotto(profile.motto),
    photo,
  };
  try {
    window.localStorage.setItem(WELCOME_KEY, JSON.stringify(kept));
    window.dispatchEvent(new Event(WELCOME_EVENT));
  } catch {
    // A window that refuses storage still lets the reader in for this visit.
  }
}

"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * A short response on a page or a note.
 *
 * Four kinds, kept in this browser. A note is a line of text; the other
 * three are a press. Nothing is sent anywhere.
 */

const REACTIONS = [
  { id: "insightful", mark: "💡", label: "Insightful" },
  { id: "saved", mark: "🎯", label: "Saved Me Time" },
  { id: "appreciation", mark: "❤️", label: "Appreciation" },
  { id: "notes", mark: "💬", label: "Notes" },
] as const;

type ReactionId = (typeof REACTIONS)[number]["id"];

interface StoredReactions {
  pressed: ReactionId[];
  notes: string[];
}

const EMPTY: StoredReactions = { pressed: [], notes: [] };
const NOTE_MAX = 200;

function storageKey(target: string): string {
  return `tome.reactions.${target}`;
}

function readStored(target: string): StoredReactions {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(storageKey(target));
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return EMPTY;
    const record = parsed as { pressed?: unknown; notes?: unknown };
    const pressed = Array.isArray(record.pressed)
      ? record.pressed.filter((id): id is ReactionId =>
          REACTIONS.some((reaction) => reaction.id === id && id !== "notes"),
        )
      : [];
    const notes = Array.isArray(record.notes)
      ? record.notes
          .filter((note): note is string => typeof note === "string")
          .map((note) => note.replace(/[\u0000-\u001F]/g, "").trim())
          .filter(Boolean)
          .slice(0, 20)
      : [];
    return { pressed, notes };
  } catch {
    return EMPTY;
  }
}

function writeStored(target: string, value: StoredReactions) {
  try {
    window.localStorage.setItem(storageKey(target), JSON.stringify(value));
  } catch {
    // A window that refuses storage still shows the press for this visit.
  }
}

export function ContentReactions({ target }: { target: string }) {
  const [stored, setStored] = useState<StoredReactions>(EMPTY);
  const [draft, setDraft] = useState("");
  const [noting, setNoting] = useState(false);

  useEffect(() => {
    setStored(readStored(target));
    setDraft("");
    setNoting(false);
  }, [target]);

  function toggle(id: Exclude<ReactionId, "notes">) {
    setStored((current) => {
      const pressed = current.pressed.includes(id)
        ? current.pressed.filter((entry) => entry !== id)
        : [...current.pressed, id];
      const next = { ...current, pressed };
      writeStored(target, next);
      return next;
    });
  }

  function addNote() {
    const text = draft.replace(/[\u0000-\u001F]/g, "").trim().slice(0, NOTE_MAX);
    if (!text) return;
    setStored((current) => {
      const next = { ...current, notes: [...current.notes, text].slice(-20) };
      writeStored(target, next);
      return next;
    });
    setDraft("");
    setNoting(false);
  }

  return (
    <div className="border-t border-border px-8 py-3" data-tour="page-reactions">
      <div className="flex flex-wrap gap-2">
        {REACTIONS.map((reaction) => {
          const pressed =
            reaction.id === "notes" ? noting || stored.notes.length > 0 : stored.pressed.includes(reaction.id);
          return (
            <button
              key={reaction.id}
              type="button"
              aria-pressed={reaction.id === "notes" ? noting : stored.pressed.includes(reaction.id)}
              onClick={() => {
                if (reaction.id === "notes") setNoting((open) => !open);
                else toggle(reaction.id);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs",
                pressed
                  ? "border-primary/40 bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              <span aria-hidden>{reaction.mark}</span>
              {reaction.label}
              {reaction.id !== "notes" && stored.pressed.includes(reaction.id) ? (
                <span className="tabular-nums">1</span>
              ) : null}
              {reaction.id === "notes" && stored.notes.length > 0 ? (
                <span className="tabular-nums">{stored.notes.length}</span>
              ) : null}
            </button>
          );
        })}
      </div>
      {noting ? (
        <form
          className="mt-2 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            addNote();
          }}
        >
          <input
            value={draft}
            maxLength={NOTE_MAX}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="Note"
            placeholder="A short note"
            className="h-8 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="submit"
            className="rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground"
          >
            Add
          </button>
        </form>
      ) : null}
      {stored.notes.length > 0 ? (
        <ul className="mt-2 space-y-1">
          {stored.notes.map((note, index) => (
            <li key={`${index}-${note}`} className="text-xs text-foreground/80">
              {note}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

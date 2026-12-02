"use client";

import { Heart, Lightbulb, Rocket, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/**
 * A short response on a page or a note.
 *
 * Four marks, each explained when you rest on it. Kept in this browser.
 */

const REACTIONS = [
  {
    id: "like",
    label: "Like",
    explain: "Useful. You agree with this.",
    icon: ThumbsUp,
  },
  {
    id: "insightful",
    label: "Insightful",
    explain: "This showed you something new.",
    icon: Lightbulb,
  },
  {
    id: "heart",
    label: "Heart",
    explain: "Appreciation. This mattered to you.",
    icon: Heart,
  },
  {
    id: "rocket",
    label: "Rocket",
    explain: "Send it further. This should travel.",
    icon: Rocket,
  },
] as const;

type ReactionId = (typeof REACTIONS)[number]["id"];

function storageKey(target: string): string {
  return `tome.reactions.${target}`;
}

function known(id: unknown): id is ReactionId {
  return REACTIONS.some((reaction) => reaction.id === id);
}

function readStored(target: string): ReactionId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey(target));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === "object" && Array.isArray((parsed as { pressed?: unknown }).pressed)
        ? (parsed as { pressed: unknown[] }).pressed
        : [];
    return list.filter(known);
  } catch {
    return [];
  }
}

function writeStored(target: string, pressed: ReactionId[]) {
  try {
    window.localStorage.setItem(storageKey(target), JSON.stringify(pressed));
  } catch {
    // A window that refuses storage still shows the press for this visit.
  }
}

export function ContentReactions({ target }: { target: string }) {
  const [pressed, setPressed] = useState<ReactionId[]>([]);

  useEffect(() => {
    setPressed(readStored(target));
  }, [target]);

  function toggle(id: ReactionId) {
    setPressed((current) => {
      const next = current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id];
      writeStored(target, next);
      return next;
    });
  }

  return (
    <div className="border-t border-border px-8 py-3" data-tour="page-reactions">
      <div className="flex items-center gap-1">
        {REACTIONS.map((reaction) => {
          const on = pressed.includes(reaction.id);
          const Icon = reaction.icon;
          return (
            <Tooltip key={reaction.id}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`${reaction.label}. ${reaction.explain}`}
                  onClick={() => toggle(reaction.id)}
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-full border border-border",
                    on
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">{reaction.explain}</TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}

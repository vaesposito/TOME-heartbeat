"use client";

import { Heart, Rocket, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/**
 * A short response under a notification.
 *
 * Three marks, each explained when you rest on it. Kept in this browser.
 */

const REACTIONS = [
  {
    id: "like",
    label: "Like",
    explain: "Useful. You agree with this.",
    icon: ThumbsUp,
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

const KEY = "tome.notification-reactions";

function readReactions(id: string): ReactionId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object") return [];
    const list = (parsed as Record<string, unknown>)[id];
    if (!Array.isArray(list)) return [];
    return list.filter((entry): entry is ReactionId =>
      REACTIONS.some((reaction) => reaction.id === entry),
    );
  } catch {
    return [];
  }
}

function writeReactions(id: string, reactions: ReactionId[]) {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    const record =
      parsed && typeof parsed === "object" ? { ...(parsed as Record<string, unknown>) } : {};
    record[id] = reactions;
    window.localStorage.setItem(KEY, JSON.stringify(record));
  } catch {
    // A window that refuses storage still shows the press for this visit.
  }
}

export function NotificationReactions({ id }: { id: string }) {
  const [pressed, setPressed] = useState<ReactionId[]>([]);

  useEffect(() => {
    setPressed(readReactions(id));
  }, [id]);

  function toggle(reaction: ReactionId) {
    setPressed((current) => {
      const next = current.includes(reaction)
        ? current.filter((entry) => entry !== reaction)
        : [...current, reaction];
      writeReactions(id, next);
      return next;
    });
  }

  return (
    <div className="flex items-center gap-1" data-tour="notification-reactions">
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
                  "inline-flex h-7 w-7 items-center justify-center rounded-full border border-border",
                  on
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{reaction.explain}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}

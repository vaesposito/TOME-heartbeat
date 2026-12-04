"use client";

import { Megaphone, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

import type { InAppNotificationView } from "@/types/in-app-notification";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/**
 * What a reader can do with a notification besides open it.
 *
 * Amplify shares it with the pod, either the whole group or the people they
 * pick. Kudos stays in this browser. Ask owner opens Webex with that person
 * in mind.
 */

const KUDOS_KEY = "tome.kudos";

function readKudos(id: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(KUDOS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) && parsed.includes(id);
  } catch {
    return false;
  }
}

function writeKudos(id: string) {
  try {
    const raw = window.localStorage.getItem(KUDOS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const ids = Array.isArray(parsed) ? parsed.filter((entry) => typeof entry === "string") : [];
    if (!ids.includes(id)) ids.push(id);
    window.localStorage.setItem(KUDOS_KEY, JSON.stringify(ids.slice(-100)));
  } catch {
    // A window that refuses storage still shows the kudos for this visit.
  }
}

interface Member {
  name: string;
  email: string;
}

function ownerOf(notification: InAppNotificationView): string {
  const actor = notification.actor_name?.trim();
  if (actor && actor !== "TOME" && actor !== "Platform") return actor;
  return "the page owner";
}

export function NotificationActions({
  notification,
}: {
  notification: InAppNotificationView;
}) {
  const [panel, setPanel] = useState<"amplify" | "webex" | null>(null);
  const [members, setMembers] = useState<Member[] | null>(null);
  const [wholePod, setWholePod] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const [shared, setShared] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [kudos, setKudos] = useState(false);
  const owner = ownerOf(notification);

  useEffect(() => {
    setKudos(readKudos(notification.id));
  }, [notification.id]);

  async function openAmplify() {
    setPanel((current) => (current === "amplify" ? null : "amplify"));
    if (members || !notification.entity_slug) return;
    try {
      const response = await fetch(
        `/api/tome/projects/${encodeURIComponent(notification.entity_slug)}/team`,
        { cache: "no-store" },
      );
      const body = response.ok ? await response.json() : null;
      const list = (body?.data ?? body)?.members;
      if (!Array.isArray(list)) {
        setMembers([]);
        return;
      }
      setMembers(
        list
          .map((member: { name?: string; email?: string }) => ({
            name: typeof member.name === "string" ? member.name : "",
            email: typeof member.email === "string" ? member.email : "",
          }))
          .filter((member: Member) => member.name),
      );
    } catch {
      setMembers([]);
    }
  }

  function share() {
    const names = wholePod
      ? ["your pod"]
      : (members ?? []).filter((member) => picked.includes(member.email || member.name)).map((member) => member.name);
    if (names.length === 0) return;
    setShared(wholePod ? "Shared with your pod" : `Shared with ${names.join(", ")}`);
    setPanel(null);
  }

  function ask() {
    window.open("https://web.webex.com/", "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <span className="inline-flex items-center gap-1" data-tour="notification-actions">
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            data-tour="notification-amplify"
            aria-label="Amplify to My Pod. Share this with your pod, or with the people you pick."
            onClick={() => void openAmplify()}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-full border border-border",
              panel === "amplify" || shared
                ? "border-primary/40 bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Megaphone className="h-3.5 w-3.5" aria-hidden />
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Amplify to My Pod. Share it with the people you pick.</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-pressed={kudos}
            aria-label={kudos ? "Kudos sent. This was well done." : "Kudos. This was well done."}
            data-tour="notification-kudos"
            onClick={() => {
              writeKudos(notification.id);
              setKudos(true);
            }}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-sm",
              kudos
                ? "border-primary/40 bg-primary/10"
                : "hover:bg-muted",
            )}
          >
            <span aria-hidden>🙌</span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {kudos ? "Kudos sent. This was well done." : "Kudos. This was well done."}
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label="Ask owner in Webex. Open a chat with the owner."
            data-tour="notification-webex"
            onClick={() => setPanel((current) => (current === "webex" ? null : "webex"))}
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-full border border-border",
              panel === "webex"
                ? "border-primary/40 bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden />
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Ask owner in Webex. Open a chat with the owner.</TooltipContent>
      </Tooltip>
      </span>
      {shared ? <p className="basis-full text-xs text-foreground/80">{shared}</p> : null}
      {panel === "amplify" ? (
        <div className="mt-1 basis-full space-y-2 rounded-lg border border-border p-2">
          <p className="text-xs font-medium">Share with</p>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="radio"
              name={`pod-${notification.id}`}
              checked={wholePod}
              onChange={() => setWholePod(true)}
            />
            The whole pod
          </label>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="radio"
              name={`pod-${notification.id}`}
              checked={!wholePod}
              onChange={() => setWholePod(false)}
            />
            Choose people
          </label>
          {!wholePod ? (
            <ul className="max-h-28 space-y-1 overflow-y-auto pl-5">
              {(members ?? []).map((member) => {
                const id = member.email || member.name;
                return (
                  <li key={id}>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={picked.includes(id)}
                        onChange={() =>
                          setPicked((current) =>
                            current.includes(id)
                              ? current.filter((entry) => entry !== id)
                              : [...current, id],
                          )
                        }
                      />
                      {member.name}
                    </label>
                  </li>
                );
              })}
              {members && members.length === 0 ? (
                <li className="text-xs text-muted-foreground">No one else is on this pod.</li>
              ) : null}
            </ul>
          ) : null}
          <button
            type="button"
            onClick={share}
            disabled={!wholePod && picked.length === 0}
            className={cn(
              "rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground",
              !wholePod && picked.length === 0 && "opacity-50",
            )}
          >
            Share
          </button>
        </div>
      ) : null}
      {panel === "webex" ? (
        <div className="mt-1 basis-full space-y-2 rounded-lg border border-border p-2">
          <p className="text-xs font-medium">Ask {owner} in Webex</p>
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value.slice(0, 280))}
            aria-label={`Question for ${owner}`}
            placeholder="What do you want to ask?"
            rows={2}
            className="w-full resize-none rounded-md border border-border bg-background px-2 py-1 text-xs outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={ask}
            className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"
          >
            Open Webex
          </button>
          <p className="text-[11px] text-muted-foreground">
            Webex opens in a new tab. The question stays here for you to paste.
          </p>
        </div>
      ) : null}
    </>
  );
}

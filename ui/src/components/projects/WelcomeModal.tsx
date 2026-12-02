"use client";

import * as React from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import {
  MOTTO_MAX,
  WELCOME_AVATARS,
  type WelcomeProfile,
} from "@/components/projects/welcome";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * The first thing on the catalogue.
 *
 * Avatar and motto can both be left empty. The two ways on are the first-time
 * flow, which is the walkthrough the catalogue already had, and going
 * straight into TOME.
 */
export function WelcomeModal({
  open,
  onFirstTime,
  onEnter,
}: {
  open: boolean;
  onFirstTime: (profile: WelcomeProfile) => void;
  onEnter: (profile: WelcomeProfile) => void;
}) {
  const [avatar, setAvatar] = React.useState<string | null>(null);
  const [motto, setMotto] = React.useState("");
  const leaving = React.useRef<"flow" | "enter" | null>(null);

  function profile(): WelcomeProfile {
    return { avatar, motto };
  }

  function choose(kind: "flow" | "enter") {
    leaving.current = kind;
    const next = profile();
    if (kind === "flow") onFirstTime(next);
    else onEnter(next);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        if (leaving.current === "flow") {
          leaving.current = null;
          return;
        }
        leaving.current = null;
        onEnter(profile());
      }}
    >
      <DialogContent className="max-w-lg gap-0 overflow-hidden p-0">
        <div className="space-y-5 px-6 pb-6 pt-7">
          <div className="space-y-2 pr-6">
            <DialogTitle className="text-2xl font-semibold tracking-tight">
              Welcome to TOME
            </DialogTitle>
            <DialogDescription className="text-sm leading-6">
              Choose your avatar and a motto, if you like. Where would you like to start?
            </DialogDescription>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-foreground">
              Avatar <span className="font-normal text-muted-foreground">optional</span>
            </legend>
            <div className="grid grid-cols-6 gap-2">
              {WELCOME_AVATARS.map((entry) => {
                const selected = avatar === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={selected}
                    aria-label={entry.name}
                    onClick={() => setAvatar(selected ? null : entry.id)}
                    className={cn(
                      "rounded-full p-0.5 transition",
                      selected
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "hover:ring-2 hover:ring-primary/40 hover:ring-offset-2 hover:ring-offset-background",
                    )}
                  >
                    <WelcomeAvatar id={entry.id} className="h-12 w-12" />
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-foreground">
              Motto <span className="font-normal text-muted-foreground">optional</span>
            </span>
            <input
              value={motto}
              maxLength={MOTTO_MAX}
              onChange={(event) => setMotto(event.target.value)}
              placeholder="A line to keep beside you"
              aria-label="Motto"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
            />
          </label>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <Button type="button" variant="outline" onClick={() => choose("flow")}>
              1st time flow
            </Button>
            <Button type="button" onClick={() => choose("enter")}>
              Go to TOME
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import * as React from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import {
  avatarName,
  readWelcome,
  saveWelcome,
  UPLOAD_AVATAR,
  WELCOME_AVATARS,
  WELCOME_EVENT,
  type WelcomeProfile,
} from "@/components/projects/welcome";
import { portraitFromFile } from "@/components/projects/welcome-photo";
import { medalById, YOUR_MEDAL } from "@/components/tome/medals";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/**
 * The look chosen at the greeting, kept in the corner of the header.
 *
 * A name and a portrait, and the same choices again if they want a different
 * one. Nothing here is sent anywhere.
 */
export function ProfileChip() {
  const [profile, setProfile] = React.useState<WelcomeProfile | null>(null);
  const [open, setOpen] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const sync = () => setProfile(readWelcome());
    sync();
    window.addEventListener(WELCOME_EVENT, sync);
    return () => window.removeEventListener(WELCOME_EVENT, sync);
  }, []);

  if (!profile) return null;

  const name = avatarName(profile.avatar);

  function choose(avatar: string | null, photo: string | null) {
    if (!profile) return;
    saveWelcome({ ...profile, avatar, photo });
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background py-0.5 pl-0.5 pr-2.5 text-xs font-medium text-foreground hover:bg-muted"
          aria-label={name ? `${name}, your look` : "Your look"}
        >
          {profile.avatar ? (
            <WelcomeAvatar
              id={profile.avatar}
              photo={profile.photo}
              className="h-7 w-7 shrink-0"
            />
          ) : (
            <span className="h-7 w-7 shrink-0 rounded-full bg-muted" />
          )}
          <span className="max-w-[7rem] truncate">{name || "You"}</span>
          <span aria-label={`${medalById(YOUR_MEDAL).label} medal`} title={`${medalById(YOUR_MEDAL).label} medal`}>
            {medalById(YOUR_MEDAL).mark}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-3">
        <p className="text-xs font-medium text-muted-foreground">Your look</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {WELCOME_AVATARS.map((entry) => {
            const selected = profile.avatar === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={selected}
                aria-label={entry.name}
                onClick={() => choose(selected ? null : entry.id, null)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg p-1",
                  selected ? "bg-muted" : "hover:bg-muted/70",
                )}
              >
                <WelcomeAvatar id={entry.id} className="h-10 w-10" />
                <span className="w-full truncate text-center text-[10px] text-muted-foreground">
                  {entry.name}
                </span>
              </button>
            );
          })}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          aria-label="Upload a picture"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            void portraitFromFile(file).then((photo) => {
              if (photo) choose(UPLOAD_AVATAR, photo);
            });
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mt-2 w-full rounded-md border border-border px-2 py-1.5 text-left text-xs text-muted-foreground hover:text-foreground"
        >
          Upload a picture
        </button>
      </PopoverContent>
    </Popover>
  );
}

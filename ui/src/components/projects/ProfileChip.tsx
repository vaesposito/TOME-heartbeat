"use client";

import Link from "next/link";
import * as React from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import {
  avatarName,
  readWelcome,
  WELCOME_EVENT,
  type WelcomeProfile,
} from "@/components/projects/welcome";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/**
 * A reminder of the look, in the corner of the header.
 *
 * Portrait and motto only. The profile page is where the rest of the person
 * is, including the medal.
 */
export function ProfileChip() {
  const [profile, setProfile] = React.useState<WelcomeProfile | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const sync = () => setProfile(readWelcome());
    sync();
    window.addEventListener(WELCOME_EVENT, sync);
    return () => window.removeEventListener(WELCOME_EVENT, sync);
  }, []);

  if (!profile) return null;

  const name = avatarName(profile.avatar);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background py-0.5 pl-0.5 pr-2.5 text-xs font-medium text-foreground hover:bg-muted"
          data-tour="profile-look"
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
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-3">
        <div className="flex items-center gap-3">
          {profile.avatar ? (
            <WelcomeAvatar id={profile.avatar} photo={profile.photo} className="h-12 w-12 shrink-0" />
          ) : (
            <span className="h-12 w-12 shrink-0 rounded-full bg-muted" />
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{name || "You"}</p>
            <p className="truncate text-xs text-muted-foreground">
              {profile.motto || "No motto yet"}
            </p>
          </div>
        </div>
        <Link
          href="/profile"
          onClick={() => setOpen(false)}
          className="mt-3 inline-flex text-sm font-medium text-primary underline underline-offset-2"
        >
          See more
        </Link>
      </PopoverContent>
    </Popover>
  );
}

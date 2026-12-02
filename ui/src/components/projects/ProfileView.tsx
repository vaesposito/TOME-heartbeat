"use client";

import { useEffect, useRef, useState } from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import {
  avatarName,
  readWelcome,
  saveWelcome,
  UPLOAD_AVATAR,
  WELCOME_AVATARS,
  WELCOME_EVENT,
  ROLE_MAX,
  type WelcomeProfile,
} from "@/components/projects/welcome";
import { portraitFromFile } from "@/components/projects/welcome-photo";
import { MEDALS, STREAK_VISITS, YOUR_MEDAL, medalById } from "@/components/tome/medals";
import { MedalArt, StreakArt } from "@/components/tome/marks";
import { cn } from "@/lib/utils";

/**
 * The signed-in reader: the look they chose, and the medal their use has earned.
 *
 * The header only reminds them of the portrait and the motto. The tier, and
 * the step that would raise it, live here.
 */

const READER = "Avery Quinn";

export function ProfileView() {
  const [profile, setProfile] = useState<WelcomeProfile | null>(null);
  const [motto, setMotto] = useState("");
  const [role, setRole] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const current = medalById(YOUR_MEDAL);
  const gold = medalById("gold");

  useEffect(() => {
    const load = () => {
      const next = readWelcome();
      setProfile(next);
      setMotto(next?.motto ?? "");
      setRole(next?.role ?? "");
    };
    load();
    window.addEventListener(WELCOME_EVENT, load);
    return () => window.removeEventListener(WELCOME_EVENT, load);
  }, []);

  function choose(avatar: string | null, photo: string | null) {
    saveWelcome({
      avatar,
      motto,
      role,
      photo,
    });
  }

  const name = avatarName(profile?.avatar ?? null);

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-6">
      <h1 className="text-xl font-semibold">{READER}</h1>
      <div className="mt-6 flex items-center gap-4">
        {profile?.avatar ? (
          <WelcomeAvatar id={profile.avatar} photo={profile.photo} className="h-20 w-20 shrink-0" />
        ) : (
          <span className="h-20 w-20 shrink-0 rounded-2xl bg-muted" />
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium">{name || "You"}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {profile?.role ? profile.role : "No role yet"}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {profile?.motto ? profile.motto : "No motto yet"}
          </p>
        </div>
      </div>

      <div data-tour="profile-streak">
        <StreakArt className="mt-8 h-28 w-full" />
      </div>
      <p className="mt-3 text-sm">
        You used TOME {STREAK_VISITS} times this week. You&apos;re on a streak.
      </p>

      <section className="mt-8">
        <div className="flex items-center gap-4" data-tour="profile-medal">
          <MedalArt tier={current.id} className="h-28 w-24 shrink-0" />
          <div>
            <h2 className="text-sm font-semibold">{current.label} medal</h2>
            <p className="mt-2 text-sm">
              <span className="font-medium">To reach {gold.label} </span>
              <span className="text-muted-foreground">{gold.behavior}.</span>
            </p>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {MEDALS.map((medal) => {
            const here = medal.id === current.id;
            return (
              <li key={medal.id} className="flex items-center gap-3">
                <MedalArt tier={medal.id} className="h-10 w-8 shrink-0" />
                <span className={here ? "text-sm font-medium" : "text-xs text-muted-foreground"}>
                  {medal.label}
                  {here ? " · you are here" : ` · ${medal.persona}`}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold">Your look</h2>
        <div className="mt-3 grid grid-cols-6 gap-2">
          {WELCOME_AVATARS.map((entry) => {
            const selected = profile?.avatar === entry.id;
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
          className="mt-3 rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          Upload a picture
        </button>
        <label className="mt-4 block text-xs font-medium text-muted-foreground" htmlFor="profile-role">
          Role
        </label>
        <input
          id="profile-role"
          value={role}
          maxLength={ROLE_MAX}
          onChange={(event) => setRole(event.target.value)}
          onBlur={(event) => {
            const next = event.target.value;
            setRole(next);
            saveWelcome({
              avatar: profile?.avatar ?? null,
              motto,
              role: next,
              photo: profile?.photo ?? null,
            });
          }}
          placeholder="What you do here"
          className="mt-1 h-9 w-full rounded-md border border-border bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
        />
        <label className="mt-4 block text-xs font-medium text-muted-foreground" htmlFor="profile-motto">
          Motto
        </label>
        <input
          id="profile-motto"
          value={motto}
          maxLength={80}
          onChange={(event) => setMotto(event.target.value)}
          onBlur={() => choose(profile?.avatar ?? null, profile?.photo ?? null)}
          className="mt-1 h-9 w-full rounded-md border border-border bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-primary/40"
        />
      </section>
    </main>
  );
}

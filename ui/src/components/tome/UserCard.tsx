"use client";

import { useEffect, useState, type ReactNode } from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { readWelcome, WELCOME_EVENT, type WelcomeProfile } from "@/components/projects/welcome";
import { medalById } from "@/components/tome/medals";
import { MedalArt } from "@/components/tome/marks";
import { personByHandle, type Person } from "@/components/tome/people";

/**
 * A person, as a reader meets them.
 *
 * Portrait, motto, the last thing they wrote, and the role they hold on
 * each space. The reader's own portrait and motto, when they chose one,
 * stand in for Avery, who is the person this prototype signs in as.
 */

const YOU = "avery.quinn@example.com";

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "");
  return letters.join("") || "?";
}

export function UserCard({
  person,
  label,
}: {
  person: Person;
  /** Why this card is here: the last editor, or the owner of the space. */
  label?: string;
}) {
  const [welcome, setWelcome] = useState<WelcomeProfile | null>(null);

  useEffect(() => {
    const load = () => setWelcome(readWelcome());
    load();
    window.addEventListener(WELCOME_EVENT, load);
    return () => window.removeEventListener(WELCOME_EVENT, load);
  }, []);

  const yours = person.email === YOU && welcome;
  const avatar = yours && welcome.avatar ? welcome.avatar : person.avatar;
  const motto = yours && welcome.motto ? welcome.motto : person.motto;
  const medal = person.medal ? medalById(person.medal) : null;
  const owners = person.roles.filter((role) => role.role === "Owner");
  const members = person.roles.filter((role) => role.role === "Member");

  return (
    <article className="rounded-xl border border-border bg-card p-3">
      {label ? (
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      ) : null}
      <div className="flex items-center gap-3">
        {avatar ? (
          <WelcomeAvatar id={avatar} photo={yours ? welcome.photo : null} className="h-10 w-10 shrink-0" />
        ) : (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {initials(person.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">
            {person.name}
            {medal ? (
              <span className="ml-1.5 inline-flex items-center gap-1 align-middle text-xs font-medium text-muted-foreground">
                <MedalArt tier={medal.id} className="h-5 w-4" />
                {medal.label}
              </span>
            ) : null}
          </span>
          {motto ? (
            <span className="block truncate text-xs text-muted-foreground">{motto}</span>
          ) : null}
        </span>
      </div>
      {person.lastContent ? (
        <p className="mt-2 text-xs text-foreground/80">
          <span className="font-medium text-muted-foreground">Last </span>
          {person.lastContent}
        </p>
      ) : null}
      {owners.length > 0 ? (
        <p className="mt-1 text-xs text-foreground/80">
          <span className="font-medium text-muted-foreground">Owner · </span>
          {owners.map((role) => role.space).join(", ")}
        </p>
      ) : null}
      {members.length > 0 ? (
        <p className="mt-1 text-xs text-foreground/80">
          <span className="font-medium text-muted-foreground">Member · </span>
          {members.map((role) => role.space).join(", ")}
        </p>
      ) : null}
    </article>
  );
}

/** A name that opens that person's card. */
export function UserCardButton({
  handle,
  className,
  children,
}: {
  handle: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const person = personByHandle(handle);
  if (!person) return <span className={className}>{children}</span>;
  return (
    <span className="block min-w-0 flex-1">
      <button
        type="button"
        className={className}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {children}
      </button>
      {open ? (
        <span className="mt-2 block">
          <UserCard person={person} />
        </span>
      ) : null}
    </span>
  );
}

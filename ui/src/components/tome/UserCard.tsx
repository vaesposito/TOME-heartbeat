"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { readWelcome, WELCOME_EVENT, type WelcomeProfile } from "@/components/projects/welcome";
import { medalById } from "@/components/tome/medals";
import { MedalArt } from "@/components/tome/marks";
import { isReader, personByHandle, READER_EMAIL, type Person, type SpaceRole } from "@/components/tome/people";
import { cn } from "@/lib/utils";

/**
 * A person, as a reader meets them.
 *
 * Portrait, motto, the last thing they wrote, and the role they hold on
 * each space. The reader's own portrait and motto, when they chose one,
 * stand in for Avery, who is the person this prototype signs in as.
 */

const YOU = READER_EMAIL;

function ReaderTitle({ handle }: { handle: string }) {
  const [role, setRole] = useState("");
  useEffect(() => {
    const load = () => setRole(isReader(handle) ? (readWelcome()?.role ?? "") : "");
    load();
    window.addEventListener(WELCOME_EVENT, load);
    return () => window.removeEventListener(WELCOME_EVENT, load);
  }, [handle]);
  if (!role) return null;
  return <span className="font-normal text-muted-foreground"> · {role}</span>;
}

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "");
  return letters.join("") || "?";
}

function SpaceLink({ role }: { role: SpaceRole }) {
  return (
    <Link
      href={`/projects/${role.slug}/tome`}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-0.5 pl-1 pr-2.5 text-xs text-foreground shadow-sm hover:border-primary/50"
    >
      <span
        aria-hidden
        className="h-4 w-4 rounded-md bg-gradient-to-br from-sky-400 via-slate-900 to-amber-500"
      />
      {role.space}
    </Link>
  );
}

function RoleLinks({ title, roles }: { title: string; roles: SpaceRole[] }) {
  if (roles.length === 0) return null;
  return (
    <div className="mt-2">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {roles.map((role) => (
          <SpaceLink key={role.slug} role={role} />
        ))}
      </div>
    </div>
  );
}

export function UserCard({
  person,
  label,
  collapsible = false,
}: {
  person: Person;
  /** Why this card is here: the last editor, or the owner of the space. */
  label?: string;
  /** Under a title, the card starts closed and opens on the name. */
  collapsible?: boolean;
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
  const [open, setOpen] = useState(!collapsible);

  const portrait = avatar ? (
    <WelcomeAvatar id={avatar} photo={yours ? welcome.photo : null} className="h-8 w-8 shrink-0" />
  ) : (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-semibold text-primary">
      {initials(person.name)}
    </span>
  );

  const details = (
    <div className="pt-2">
      {motto ? <p className="text-xs text-muted-foreground">{motto}</p> : null}
      {person.lastContent ? (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2 py-1 text-xs">
          <span aria-hidden className="h-3.5 w-3.5 rounded-sm bg-gradient-to-br from-amber-200 to-amber-700" />
          {person.lastContent}
        </p>
      ) : null}
      <RoleLinks title="Owner" roles={owners} />
      <RoleLinks title="Member" roles={members} />
    </div>
  );

  if (collapsible) {
    return (
      <div className="border-b border-border px-5">
        <button
          type="button"
          aria-expanded={open}
          data-tour="page-author"
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center gap-2 py-2 text-left"
        >
          {portrait}
          <span className="min-w-0 flex-1 truncate text-sm">
            <span className="text-muted-foreground">{label ? `${label} ` : ""}</span>
            <span className="font-medium">{person.name}</span>
            <ReaderTitle handle={person.email || person.name} />
            {medal ? (
              <span className="ml-1.5 inline-flex items-center gap-1 align-middle text-xs text-muted-foreground">
                <MedalArt tier={medal.id} className="inline h-4 w-3.5" />
                {medal.label}
              </span>
            ) : null}
          </span>
          <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground", open && "rotate-180")} />
        </button>
        {open ? <div className="pb-3 pl-10">{details}</div> : null}
      </div>
    );
  }

  return (
    <article className="rounded-xl border border-border bg-card p-3">
      {label ? (
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      ) : null}
      <div className="flex items-center gap-3">
        {portrait}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-foreground">
            {person.name}
            <ReaderTitle handle={person.email || person.name} />
            {medal ? (
              <span className="ml-1.5 inline-flex items-center gap-1 align-middle text-xs font-medium text-muted-foreground">
                <MedalArt tier={medal.id} className="h-5 w-4" />
                {medal.label}
              </span>
            ) : null}
          </span>
        </span>
      </div>
      {details}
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

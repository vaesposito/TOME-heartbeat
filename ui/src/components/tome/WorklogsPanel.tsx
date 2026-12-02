"use client";

import { ChevronDown, ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";

import { PanelShell } from "@/components/tome/PanelHeader";
import { TomeEmpty } from "@/components/tome/TomeEmpty";
import { personByHandle, isReader } from "@/components/tome/people";
import { readWelcome, WELCOME_EVENT } from "@/components/projects/welcome";
import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { cn } from "@/lib/utils";

/**
 * What each person on the team has been doing.
 *
 * One log per member, including someone who has written nothing yet, so the
 * section is the roster rather than only the people who happened to post.
 */

interface WorklogEntry {
  id: string;
  at: string;
  title: string;
  detail: string;
}

interface WorklogMember {
  name: string;
  email?: string;
  role?: string;
  entries: WorklogEntry[];
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part.charAt(0).toUpperCase()).join("") || "?";
}

function when(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function countLabel(count: number): string {
  if (count === 0) return "Nothing yet";
  if (count === 1) return "1 entry";
  return `${count} entries`;
}

function WorklogRow({
  member,
  readerRole,
}: {
  member: WorklogMember;
  readerRole: string;
}) {
  const [open, setOpen] = useState(false);
  const permission = roleLabel(member.role);
  const title = isReader(member.email || member.name) && readerRole ? readerRole : permission;
  const entries = member.entries ?? [];
  const portrait = personByHandle(member.name)?.avatar;

  return (
    <li className="border-b border-border last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-2 py-2 text-left"
      >
        {portrait ? (
          <WelcomeAvatar id={portrait} className="h-6 w-6 shrink-0" />
        ) : (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
            {initials(member.name)}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-sm">
          <span className="font-medium">{member.name}</span>
          {title ? <span className="text-muted-foreground"> · {title}</span> : null}
        </span>
        <span className="shrink-0 text-xs text-muted-foreground">{countLabel(entries.length)}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted-foreground", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        entries.length === 0 ? (
          <p className="pb-3 pl-8 text-sm text-muted-foreground">Nothing written yet.</p>
        ) : (
          <ol className="space-y-2 pb-3 pl-8">
            {entries.map((entry) => (
              <li key={entry.id}>
                <p className="text-sm">
                  <span className="text-muted-foreground">{when(entry.at)} · </span>
                  {entry.title}
                </p>
                {entry.detail ? (
                  <p className="text-sm text-muted-foreground">{entry.detail}</p>
                ) : null}
              </li>
            ))}
          </ol>
        )
      ) : null}
    </li>
  );
}

function roleLabel(role: string | undefined): string {
  if (role === "owner") return "Owner";
  if (role === "admin") return "Admin";
  if (role === "member") return "Member";
  return "";
}

export function WorklogsPanel({ slug }: { slug: string }) {
  const [members, setMembers] = useState<WorklogMember[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [readerRole, setReaderRole] = useState("");

  useEffect(() => {
    const load = () => setReaderRole(readWelcome()?.role ?? "");
    load();
    window.addEventListener(WELCOME_EVENT, load);
    return () => window.removeEventListener(WELCOME_EVENT, load);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    fetch(`/api/tome/projects/${encodeURIComponent(slug)}/worklogs`, {
      cache: "no-store",
    })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("failed"))))
      .then((body) => {
        if (cancelled) return;
        const data = body?.data ?? body;
        const list = Array.isArray(data?.members) ? data.members : null;
        if (!list) {
          setFailed(true);
          setMembers([]);
          return;
        }
        setMembers(list as WorklogMember[]);
      })
      .catch(() => {
        if (!cancelled) {
          setFailed(true);
          setMembers([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [slug, attempt]);

  return (
    <PanelShell
      title="Worklogs"
      description="What each person on this team has been doing."
    >
      {members === null ? (
        <p className="text-sm text-muted-foreground">Reading the logs…</p>
      ) : failed ? (
        <TomeEmpty
          icon={<ClipboardList />}
          headline="Could not load worklogs"
          hint="The logs for this team did not come back."
          action={{ label: "Try again", onClick: () => setAttempt((n) => n + 1) }}
        />
      ) : members.length === 0 ? (
        <TomeEmpty
          icon={<ClipboardList />}
          headline="No one is on this team yet"
          hint="Worklogs appear once the space has people to write them."
        />
      ) : (
        <ul>
          {members.map((member) => (
            <WorklogRow
              key={member.email || member.name}
              member={member}
              readerRole={readerRole}
            />
          ))}
        </ul>
      )}
    </PanelShell>
  );
}

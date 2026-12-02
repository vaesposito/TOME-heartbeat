"use client";

import { ClipboardList } from "lucide-react";
import { useEffect, useState } from "react";

import { PanelShell } from "@/components/tome/PanelHeader";
import { TomeEmpty } from "@/components/tome/TomeEmpty";
import { personByHandle, isReader } from "@/components/tome/people";
import { readWelcome, WELCOME_EVENT } from "@/components/projects/welcome";
import { UserCardButton } from "@/components/tome/UserCard";
import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";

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
        <ul className="space-y-4">
          {members.map((member) => {
            const permission = roleLabel(member.role);
            const title =
              isReader(member.email || member.name) && readerRole ? readerRole : permission;
            const entries = member.entries ?? [];
            const portrait = personByHandle(member.name)?.avatar;
            return (
              <li
                key={member.email || member.name}
                className="rounded-xl border border-border bg-card"
              >
                <header className="flex items-center gap-3 border-b border-border px-4 py-3">
                  {portrait ? (
                    <WelcomeAvatar id={portrait} className="h-9 w-9 shrink-0" />
                  ) : (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {initials(member.name)}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <UserCardButton
                      handle={member.email || member.name}
                      className="block truncate text-left text-sm font-semibold text-foreground"
                    >
                      {member.name}
                    </UserCardButton>
                    {title ? (
                      <span className="block text-xs text-muted-foreground">{title}</span>
                    ) : null}
                  </span>
                </header>
                {entries.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-muted-foreground">
                    Nothing written yet.
                  </p>
                ) : (
                  <ol className="divide-y divide-border">
                    {entries.map((entry) => (
                      <li key={entry.id} className="px-4 py-3">
                        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          {when(entry.at)}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-foreground">
                          {entry.title}
                        </p>
                        {entry.detail ? (
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {entry.detail}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </PanelShell>
  );
}

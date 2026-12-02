"use client";

import { Eye } from "lucide-react";
import { useState } from "react";

import { UserCardButton } from "@/components/tome/UserCard";
import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { personByHandle } from "@/components/tome/people";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * Who has seen a page since it was updated.
 *
 * A window, opened from the header or from a notification's "Learn more":
 * a count, the shape of the last few days, and the people who read it.
 */

const VIEWERS = [
  { initials: "JB", name: "Jordan Bell", when: "12 minutes ago" },
  { initials: "SO", name: "Sam Okafor", when: "18 minutes ago" },
  { initials: "PR", name: "Priya Raman", when: "26 minutes ago" },
  { initials: "RI", name: "Rowan Imani", when: "41 minutes ago" },
];

const POINTS = [8, 10, 9, 12, 11, 14, 18, 16, 22, 48];

export function PageImpressions({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [more, setMore] = useState(false);
  const width = 280;
  const height = 72;
  const step = width / (POINTS.length - 1);
  const line = POINTS.map((value, index) => {
    const x = index * step;
    const y = height - (value / 56) * height;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  const lastX = width;
  const lastY = height - (POINTS[POINTS.length - 1] / 56) * height;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm" data-tour="page-impressions">
      <DialogHeader>
        <DialogTitle>Analytics</DialogTitle>
        <DialogDescription>Views</DialogDescription>
      </DialogHeader>
      <p className="text-xl font-semibold tracking-tight">5 impressions</p>
      <p className="mt-1 text-sm text-muted-foreground">5 people have seen this update</p>
      <div className="relative mt-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-16 w-full" aria-hidden="true">
          <path d={line} fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
          <circle cx={lastX} cy={lastY} r="3.5" fill="hsl(var(--primary))" />
        </svg>
        <span className="absolute right-2 top-0 rounded-md border border-border bg-background px-1.5 py-0.5 text-[11px] shadow-sm">
          5 views
        </span>
      </div>
      <div className="mt-4 flex gap-3 rounded-lg bg-muted/60 px-3 py-2.5">
        <Eye className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        <p className="text-sm">
          <span className="block font-medium">You published this update today</span>
          <span className="block text-muted-foreground">No further edits since then</span>
        </p>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-muted-foreground">Recent viewers</h3>
      <ul className="mt-2 space-y-3">
        {VIEWERS.map((viewer) => {
          const portrait = personByHandle(viewer.name)?.avatar;
          return (
          <li key={viewer.initials} className="flex items-start gap-3">
            {portrait ? (
              <WelcomeAvatar id={portrait} className="h-8 w-8 shrink-0" />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                {viewer.initials}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <UserCardButton
                handle={viewer.name}
                className="block truncate text-left text-sm font-medium"
              >
                {viewer.name}
              </UserCardButton>
              <span className="block text-xs text-muted-foreground">{viewer.when} · Engaged</span>
            </span>
          </li>
          );
        })}
      </ul>
      {more ? (
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          An impression is one person opening the page after this update. These four, and you, are the five.
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => setMore((open) => !open)}
        className="mt-4 w-full rounded-lg border border-border py-2 text-sm font-medium hover:bg-muted"
      >
        {more ? "Hide insights" : "View more insights"}
      </button>
      </DialogContent>
    </Dialog>
  );
}

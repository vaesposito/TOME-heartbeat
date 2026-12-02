"use client";

import Link from "next/link";
import * as React from "react";

import { NotificationFacts } from "@/components/notifications/NotificationFacts";
import { artifactLink } from "@/components/notifications/notification-presentation";
import { UnreadDot } from "@/components/notifications/UnreadDot";
import { homeLinkClass } from "@/components/tome/home/HomeCard";
import { cn } from "@/lib/utils";
import type { TomeSummaryItem } from "@/types/tome-summary";

/**
 * A notification as a home-page card shows it.
 *
 * The same facts as the bell: tagged, important, or followed, and only the
 * lines that kind carries. The whole row is one link.
 */
export function HomeNotificationRow({
  item,
  viewing,
  onOpen,
  newTab,
}: {
  item: TomeSummaryItem;
  /** Entity whose home page this is, so a row about it links to the artifact. */
  viewing: string;
  onOpen?: (item: TomeSummaryItem) => void;
  /**
   * Open the row in a new tab.
   *
   * For the hub's Overview, which is a reading of every space at once:
   * following a row there goes deep into one of them, and the survey a reader
   * came for would be gone. On a space's own home the row stays in this tab,
   * because it is a step further into the thing already being read.
   */
  newTab?: boolean;
}) {
  const target = artifactLink(item, viewing);
  const mentioned = item.reason === "mentioned";

  const body = (
    <>
      <UnreadDot unread={!item.read && !item.resolved} className="mt-[0.375rem]" />
      <NotificationFacts
        notification={{ ...item, mentioned }}
        emphasize={!item.read && !item.resolved}
        pageClassName={target ? homeLinkClass : undefined}
      />
    </>
  );

  const shell = "flex items-start gap-2 rounded-md px-2 py-1.5 -mx-2";
  if (!target) {
    return <li className={shell}>{body}</li>;
  }
  return (
    <li>
      <Link
        href={target.href}
        {...(target.external || newTab
          ? { target: "_blank", rel: "noreferrer noopener" }
          : {})}
        aria-label={target.aria}
        onClick={() => {
          if (!item.read) onOpen?.(item);
        }}
        className={cn(shell, "transition-colors hover:bg-muted/60")}
      >
        {body}
      </Link>
    </li>
  );
}

/** A card's worth of notifications, or the reason there are none. */
export function HomeNotificationList({
  items,
  viewing,
  limit,
  onOpen,
  empty,
  newTab,
}: {
  items: readonly TomeSummaryItem[];
  viewing: string;
  limit: number;
  onOpen?: (item: TomeSummaryItem) => void;
  empty: React.ReactNode;
  /**
   * Open the row in a new tab.
   *
   * For the hub's Overview, which is a reading of every space at once:
   * following a row there goes deep into one of them, and the survey a reader
   * came for would be gone. On a space's own home the row stays in this tab,
   * because it is a step further into the thing already being read.
   */
  newTab?: boolean;
}) {
  if (items.length === 0) return <>{empty}</>;
  return (
    <ul className="flex flex-col gap-0.5">
      {items.slice(0, limit).map((item) => (
        <HomeNotificationRow
          key={item.id}
          item={item}
          viewing={viewing}
          onOpen={onOpen}
          newTab={newTab}
        />
      ))}
    </ul>
  );
}

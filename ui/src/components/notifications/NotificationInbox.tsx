"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { AudienceCounts } from "@/components/notifications/AudienceCounts";
import { NotificationActions } from "@/components/notifications/NotificationActions";
import { NotificationActor } from "@/components/notifications/NotificationActor";
import { NotificationFacts, notificationChrome } from "@/components/notifications/NotificationFacts";
import { notificationReading } from "@/components/notifications/notification-presentation";
import { NotificationReactions } from "@/components/notifications/NotificationReactions";
import { UnreadDot } from "@/components/notifications/UnreadDot";
import type { InAppNotificationView } from "@/types/in-app-notification";
import { cn } from "@/lib/utils";

/**
 * Every notification, with the two things the bell does not do.
 *
 * Amplify sends one on to the pod. Kudos stays with the reader. Opening a
 * row still goes to the page it names.
 */

interface Page {
  notifications: InAppNotificationView[];
}

export function NotificationInbox() {
  const router = useRouter();
  const [rows, setRows] = useState<InAppNotificationView[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const response = await fetch("/api/notifications", { cache: "no-store" });
      if (!response.ok) throw new Error("notifications");
      const body = await response.json();
      const page = (body?.data ?? body) as Partial<Page>;
      setRows(Array.isArray(page.notifications) ? page.notifications : []);
    } catch {
      setFailed(true);
      setRows([]);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-6">
      <h1 className="text-xl font-semibold">Notifications</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Amplify one to your pod, or leave kudos.
      </p>
      {rows === null ? (
        <p className="mt-8 text-sm text-muted-foreground">Loading notifications…</p>
      ) : failed ? (
        <p className="mt-8 text-sm text-muted-foreground">
          The list did not come back.{" "}
          <button type="button" className="underline" onClick={() => void load()}>
            Try again
          </button>
        </p>
      ) : rows.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">No notifications yet.</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-xl border border-border">
          {rows.map((notification) => (
            <li
              key={notification.id}
              className={cn(
                "px-4 py-3",
                notificationChrome(notificationReading(notification).kind)?.row,
              )}
            >
              <button
                type="button"
                className="flex w-full items-start gap-2 text-left"
                onClick={() => {
                  if (notification.href) router.push(notification.href);
                }}
              >
                <UnreadDot unread={!notification.read} className="mt-[0.4375rem]" />
                <NotificationActor name={notification.actor_name} />
                <NotificationFacts notification={notification} emphasize={!notification.read} />
              </button>
              <div className="mt-2 flex flex-wrap items-center gap-1 pl-6" data-tour="notification-reactions">
                <AudienceCounts />
                <NotificationReactions id={notification.id} />
                <NotificationActions notification={notification} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

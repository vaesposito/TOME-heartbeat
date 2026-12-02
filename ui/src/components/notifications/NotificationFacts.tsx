import { cn } from "@/lib/utils";
import {
  noteCue,
  notificationReading,
  type NotificationKind,
  type NotificationReading,
} from "@/components/notifications/notification-presentation";

/**
 * The three kinds worth a different face. A followed update keeps the row it
 * already had. The difference is an edge and a word. The row keeps the
 * surface it sits on.
 */
export function notificationChrome(
  kind: NotificationKind,
): { row: string; name: string; nameClass: string } | null {
  if (kind === "important") {
    return {
      row: "border-l-2 border-l-destructive",
      name: "Important",
      nameClass: "text-destructive",
    };
  }
  if (kind === "tagged") {
    return {
      row: "border-l-2 border-l-primary",
      name: "Tagged",
      nameClass: "text-primary",
    };
  }
  if (kind === "play") {
    return {
      row: "border-l-2 border-l-[#E6B84E]",
      name: "Play",
      nameClass: "text-[#8A6416] dark:text-[#F6D7A2]",
    };
  }
  return null;
}

/**
 * A notification, in one shape for every kind.
 *
 * The first line is the thing it is about, with when at the right. The
 * second line is one sentence: who tagged you, or what happened, and the
 * space it happened in. The message follows under that, the same way on
 * every row.
 */

function sentence(reading: NotificationReading): string {
  if (reading.kind === "tagged") {
    const who = reading.who || "Someone";
    return reading.space ? `${who} tagged you in ${reading.space}` : `${who} tagged you`;
  }
  return reading.space ? `${reading.happened} in ${reading.space}` : reading.happened;
}

type Readable = Parameters<typeof notificationReading>[0];

function Note({ value }: { value: string }) {
  if (!value) return null;
  const cue = noteCue(value);
  const lead = cue ? value.slice(0, -cue.length) : null;
  return (
    <span className="mt-0.5 block whitespace-normal text-xs text-foreground/70">
      {lead === null ? (
        value
      ) : (
        <>
          {lead}
          <span className="font-medium text-primary underline underline-offset-2">{cue}</span>
        </>
      )}
    </span>
  );
}

export function NotificationFacts({
  notification,
  emphasize = false,
  pageClassName,
}: {
  notification: Readable;
  /** The page title carries the row's weight when it has not been read. */
  emphasize?: boolean;
  pageClassName?: string;
}) {
  const reading: NotificationReading = notificationReading(notification);
  const chrome = notificationChrome(reading.kind);

  return (
    <span className="min-w-0 flex-1">
      {chrome ? (
        <span className={cn("mb-0.5 block text-[10px] font-semibold uppercase tracking-wide", chrome.nameClass)}>
          {chrome.name}
        </span>
      ) : null}
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "min-w-0 flex-1 truncate text-sm text-foreground",
            emphasize ? "font-semibold" : "font-medium",
            pageClassName,
          )}
        >
          {reading.page}
        </span>
        {reading.when ? (
          <span className="shrink-0 text-[11px] tabular-nums text-foreground/60">{reading.when}</span>
        ) : null}
      </span>
      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{sentence(reading)}</span>
      <Note value={reading.note} />
    </span>
  );
}

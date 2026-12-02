import { cn } from "@/lib/utils";
import {
  noteCue,
  notificationReading,
  type NotificationReading,
} from "@/components/notifications/notification-presentation";

/**
 * A notification, in one shape for every kind.
 *
 * The first line is the thing it is about, with when at the right. The
 * second line is one sentence: who tagged you, or what happened, and the
 * space it happened in. A message follows only when it is part of the row.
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

  return (
    <span className="min-w-0 flex-1">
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

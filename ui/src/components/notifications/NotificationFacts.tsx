import { cn } from "@/lib/utils";
import {
  noteCue,
  notificationReading,
  type NotificationReading,
} from "@/components/notifications/notification-presentation";

/**
 * A notification, in one shape for every kind.
 *
 * The first line is always the kind and the space, with when at the right.
 * Everything under it is a labeled fact, in the same order: who, where, the
 * page, what happened, and the start of a message. A fact that does not
 * apply to this kind is left out, and the ones that remain stay labeled.
 */

type Readable = Parameters<typeof notificationReading>[0];

function Fact({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  if (!value) return null;
  const cue = noteCue(value);
  const lead = cue ? value.slice(0, -cue.length) : null;
  return (
    <span className="mt-0.5 flex min-w-0 items-baseline gap-2">
      <span className="w-11 shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <span
        className={cn(
          "min-w-0 text-xs text-foreground",
          cue ? "whitespace-normal" : "truncate",
          className,
        )}
      >
        {lead === null ? (
          value
        ) : (
          <>
            {lead}
            <span className="font-medium text-primary underline underline-offset-2">{cue}</span>
          </>
        )}
      </span>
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
  const heading = reading.space
    ? `${reading.kindLabel} · ${reading.space}`
    : reading.kindLabel;

  return (
    <span className="min-w-0 flex-1">
      <span className="flex items-baseline gap-2">
        <span className="min-w-0 flex-1 truncate text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {heading}
        </span>
        {reading.when ? (
          <span className="shrink-0 text-[11px] tabular-nums text-foreground/60">{reading.when}</span>
        ) : null}
      </span>
      <Fact label="Who" value={reading.who} />
      <Fact label="Where" value={reading.where} />
      <Fact
        label="Page"
        value={reading.page}
        className={cn(emphasize ? "font-semibold" : "font-medium", pageClassName)}
      />
      <Fact label="What" value={reading.happened} />
      <Fact label="Note" value={reading.note} className="text-foreground/70" />
    </span>
  );
}

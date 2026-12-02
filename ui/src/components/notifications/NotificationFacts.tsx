import { cn } from "@/lib/utils";
import {
  notificationReading,
  type NotificationReading,
} from "@/components/notifications/notification-presentation";

/**
 * A notification, as the three kinds read.
 *
 * Tagged: the space, who tagged you, when, the page, and the start of the
 * message when there is one. Important and followed: the space, when, where,
 * the page, and what happened.
 */

type Readable = Parameters<typeof notificationReading>[0];

function Line({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  if (!children) return null;
  return <span className={cn("block truncate", className)}>{children}</span>;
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
  const heading =
    reading.kind === "followed" && reading.space
      ? `Followed · ${reading.space}`
      : reading.kindLabel;

  return (
    <span className="min-w-0 flex-1">
      <Line className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {heading}
      </Line>
      {reading.kind === "followed" ? null : (
        <Line className="mt-0.5 text-xs text-foreground">{reading.space}</Line>
      )}
      <Line className="mt-0.5 text-xs text-foreground/80">{reading.who}</Line>
      <Line className="mt-0.5 text-[11px] tabular-nums text-foreground/60">{reading.when}</Line>
      <Line className="mt-0.5 text-xs text-muted-foreground">{reading.where}</Line>
      <Line
        className={cn(
          "mt-0.5 text-sm leading-snug",
          emphasize ? "font-semibold" : "font-medium",
          pageClassName,
        )}
      >
        {reading.page}
      </Line>
      <Line className="mt-0.5 text-xs text-foreground/80">{reading.happened}</Line>
      <Line className="mt-0.5 text-xs text-foreground/70">{reading.note}</Line>
    </span>
  );
}

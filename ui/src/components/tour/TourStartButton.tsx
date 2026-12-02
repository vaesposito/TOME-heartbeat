"use client";

import { ChevronRight, Compass, Minus, Search, X } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  TOUR_CATEGORIES,
  TOURS,
  NOTIFICATIONS_TOUR_ID,
} from "@/components/tour/tour-catalog";
import { prefetchTourSubject } from "@/components/tour/TourRunner";
import { startTour } from "@/components/tour/tour";
import { cn } from "@/lib/utils";

/**
 * Starts a walkthrough.
 *
 * A window event rather than a shared context: the runner is mounted in the
 * app shell, far above anything that would sensibly offer to start one, and
 * one event spares every page in between a provider it has no other use
 * for. The same convention the notification bell already uses to ask for a
 * refresh.
 */
export function TourStartButton({
  label = "Take the tour",
  tourId = NOTIFICATIONS_TOUR_ID,
  className,
  icon,
  onStart,
}: {
  label?: string;
  /** Which tour to start. */
  tourId?: string;
  className?: string;
  icon?: React.ReactNode;
  /** Run before the tour starts, for a host that has to prepare the page. */
  onStart?: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn("h-8 gap-1.5 px-2 text-xs text-muted-foreground", className)}
      onClick={() => {
        onStart?.();
        startTour(tourId);
      }}
    >
      {icon ?? <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
      {label}
    </Button>
  );
}

/**
 * Offers the walkthroughs and starts the chosen one.
 *
 * Asking which tour before starting one, rather than running a single tour
 * of everything: most people arrive wanting one thing, and twenty steps to
 * reach it is a toll rather than a tour. Each entry says what it covers, so
 * the choice can be made without taking all of them.
 */
export function TourMenu({
  label = "Take a tour",
  className,
  onStart,
}: {
  label?: string;
  className?: string;
  /**
   * Run before the chosen tour starts.
   *
   * For a host that has to put itself into the state a first step describes
   * — the catalogue's tours open on the project tab, and the reader may be
   * looking at another one.
   */
  onStart?: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [compact, setCompact] = React.useState(false);
  const needle = query.trim().toLowerCase();
  const visible = TOURS.filter((tour) => {
    if (!needle) return true;
    const shelf = TOUR_CATEGORIES.find((category) => category.id === tour.category);
    return [tour.name, tour.blurb, shelf?.label ?? ""].some((text) =>
      text.toLowerCase().includes(needle),
    );
  });

  function choose(id: string) {
    setOpen(false);
    onStart?.();
    startTour(id);
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        // A fresh library each time it is opened: a search left over from
        // the last look would hide the tour someone came back for.
        if (next) {
          setQuery("");
          setCompact(false);
          // Reading the names takes about as long as finding the project the
          // project-bound steps borrow, so the two happen together and the
          // chosen tour opens on the page it is about rather than on a wait.
          prefetchTourSubject();
        }
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-8 gap-1.5 px-2 text-xs text-muted-foreground animate-tour-glow",
            className,
          )}
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[24rem] overflow-hidden border-border bg-popover p-0"
      >
        <div className="flex items-center gap-2.5 border-b border-border px-3 py-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold leading-tight text-primary">
              TOME guide
            </span>
            <span className="block text-xs text-muted-foreground">
              Walkthrough library
            </span>
          </span>
          <button
            type="button"
            aria-label={compact ? "Expand walkthrough library" : "Collapse walkthrough library"}
            onClick={() => setCompact((current) => !current)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Close walkthrough library"
            onClick={() => setOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!compact && (
          <div className="space-y-3 px-4 py-4">
            <h2 className="text-lg font-semibold tracking-tight">
              Choose a walkthrough
            </h2>
            <label className="relative block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tours..."
                aria-label="Search tours"
                className="h-10 w-full rounded-lg border border-border bg-background/70 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
              />
            </label>
            {!needle && (
              <p className="text-xs text-muted-foreground">
                New to TOME? Start with{" "}
                <button
                  type="button"
                  onClick={() => choose(TOURS[0].id)}
                  className="font-medium text-foreground underline decoration-foreground/40 underline-offset-2 hover:decoration-foreground"
                >
                  the first tour
                </button>
                .
              </p>
            )}
            <div className="max-h-80 space-y-4 overflow-y-auto pr-1">
              {visible.length === 0 ? (
                <p className="px-1 py-6 text-center text-sm text-muted-foreground">
                  No walkthrough matches that.
                </p>
              ) : (
                TOUR_CATEGORIES.map((category) => {
                  const tours = visible.filter((tour) => tour.category === category.id);
                  if (tours.length === 0) return null;
                  return (
                    <section key={category.id} className="space-y-2">
                      <h3 className="px-0.5 text-xs font-medium text-muted-foreground">
                        {category.label}
                      </h3>
                      <ul className="space-y-2">
                        {tours.map((tour) => (
                          <li key={tour.id}>
                            <button
                              type="button"
                              onClick={() => choose(tour.id)}
                              className="flex w-full items-center gap-3 rounded-lg border border-border bg-background/40 px-3.5 py-3 text-left transition-colors hover:bg-muted"
                            >
                              <span className="min-w-0 flex-1">
                                <span className="flex items-baseline gap-2 text-sm font-semibold text-foreground">
                                  <span>{tour.name}</span>
                                  {tour.id === "heartbeat" ? (
                                    <span className="font-normal tracking-wide text-muted-foreground" aria-hidden="true">
                                      ـ٨♡٨ـ
                                    </span>
                                  ) : null}
                                </span>
                                <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                                  {tour.blurb}
                                </span>
                              </span>
                              <ChevronRight
                                className="h-4 w-4 shrink-0 text-muted-foreground"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })
              )}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

"use client";

import { ChevronRight, Minus, Plus, Search, Sparkles } from "lucide-react";
import * as React from "react";

import { startTour } from "@/components/tour/tour";
import { WHATS_NEW, whatsNewCount, type WhatsNewItem } from "@/components/projects/whats-new";

/** Remembers a collapse for this visit, and nothing else. */
const OPEN_KEY = "tome.whats-new.open";

function readOpen(): boolean {
  try {
    return sessionStorage.getItem(OPEN_KEY) !== "0";
  } catch {
    return true;
  }
}

function rememberOpen(open: boolean): void {
  try {
    sessionStorage.setItem(OPEN_KEY, open ? "1" : "0");
  } catch {
    // A window that refuses storage still collapses until the next render.
  }
}

/**
 * The UI updates in this release, on the catalogue that greets a reader.
 *
 * Open on arrival, because the point of the section is to be seen. A search
 * sits first, the same way the walkthrough library does, and an update that
 * has a walkthrough starts it.
 */
export function WhatsNew({ onStart }: { onStart?: () => void }) {
  const [open, setOpen] = React.useState(true);
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const count = whatsNewCount();

  React.useEffect(() => {
    setOpen(readOpen());
  }, []);

  function toggle() {
    setOpen((current) => {
      rememberOpen(!current);
      return !current;
    });
  }

  function show(item: WhatsNewItem) {
    if (!item.tourId) return;
    onStart?.();
    startTour(item.tourId);
  }

  const groups = WHATS_NEW.map((group) => ({
    ...group,
    items: group.items.filter((item) => {
      if (!needle) return true;
      return [group.label, item.title, item.detail].some((text) =>
        text.toLowerCase().includes(needle),
      );
    }),
  })).filter((group) => group.items.length > 0);

  return (
    <section
      aria-label="What's new"
      className="overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-tight text-primary">
            What&apos;s new
          </span>
          <span className="block text-xs text-muted-foreground">
            {count} UI updates in this release
          </span>
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Collapse what's new" : "Expand what's new"}
          onClick={toggle}
          className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {open ? (
            <Minus className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="space-y-3 px-4 py-4">
          <h2 className="text-lg font-semibold tracking-tight">
            UI updates and new features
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
              placeholder="Search updates..."
              aria-label="Search updates"
              className="h-10 w-full rounded-lg border border-border bg-background/70 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/40"
            />
          </label>
          <div className="max-h-[28rem] space-y-4 overflow-y-auto pr-1">
            {groups.length === 0 ? (
              <p className="px-1 py-6 text-center text-sm text-muted-foreground">
                No update matches that.
              </p>
            ) : (
              groups.map((group) => (
                <section key={group.id} className="space-y-2">
                  <h3 className="px-0.5 text-xs font-medium text-muted-foreground">
                    {group.label}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <Update item={item} onShow={() => show(item)} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/** One update. A walkthrough makes the card a button; the rest stay text. */
function Update({ item, onShow }: { item: WhatsNewItem; onShow: () => void }) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-foreground">
          {item.title}
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
          {item.detail}
        </span>
      </span>
      {item.tourId && (
        <ChevronRight
          className="h-4 w-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      )}
    </>
  );
  const className =
    "flex w-full items-center gap-3 rounded-lg border border-border bg-background/40 px-3.5 py-3 text-left";

  if (!item.tourId) {
    return <div className={className}>{body}</div>;
  }

  return (
    <button
      type="button"
      onClick={onShow}
      aria-label={`Show me ${item.title}`}
      className={`${className} transition-colors hover:bg-muted`}
    >
      {body}
    </button>
  );
}

"use client";

import type { ReactNode } from "react";
import { Braces, ChevronRight, Plug, Webhook } from "lucide-react";

import { ProviderLogo } from "@/components/credentials/provider-logo";
import { PanelShell } from "@/components/tome/PanelHeader";
import { CUSTOM_SOURCES, type TomeSource, type SourceWithPages } from "@/lib/tome/sources";

/**
 * Everything this space reads from, one row per system.
 *
 * The landing page behind the rail's Sources row, which like every other
 * first-level row has to go somewhere rather than only open. Each system
 * says how much of this space came from it, so a reader can see at a glance
 * where the material is actually coming from — and which systems are
 * connected to nothing.
 */
export function SourceMark({ source, className }: { source: TomeSource; className: string }) {
  if (source.id === "webhook") {
    return <Webhook className={className} aria-hidden />;
  }
  if (source.id === "api") {
    return <Braces className={className} aria-hidden />;
  }
  return <ProviderLogo provider={source.provider} className={className} />;
}

const EXAMPLE_LINK = "https://reviewa.outshiftdesign.com/p/racujp26/#overview";

const EXAMPLE_EVENT = `{
  "link": "${EXAMPLE_LINK}",
  "title": "Overview",
  "content": "The writing on the page.",
  "comments": [
    { "author": "Reviewer", "text": "A comment left on the page." }
  ]
}`;

/** One link in, one page out: the writing, then the comments under it. */
function SourceExample({ tour }: { tour: "custom-webhook" | "custom-api" }) {
  return (
    <div className="space-y-2" data-tour={tour}>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Example
      </p>
      <p className="text-sm leading-6 text-foreground">
        Add{" "}
        <span className="break-all font-mono text-xs">{EXAMPLE_LINK}</span>
        . TOME creates one page from the content, then the comments.
      </p>
      <pre className="overflow-x-auto rounded-md border bg-muted/40 px-3 py-2 font-mono text-[11px] leading-5">
        {EXAMPLE_EVENT}
      </pre>
      <div className="rounded-md border px-3 py-3 text-sm">
        <p className="font-medium">Overview</p>
        <p className="mt-1 break-all text-xs text-muted-foreground">{EXAMPLE_LINK}</p>
        <p className="mt-3">The writing on the page.</p>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Comments
        </p>
        <p className="mt-1">Reviewer — A comment left on the page.</p>
      </div>
    </div>
  );
}

function SourceRow({
  source,
  trailing,
  onOpen,
}: {
  source: TomeSource;
  trailing: ReactNode;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-3 px-2 py-4 text-left transition-colors hover:bg-muted/60"
    >
      <SourceMark source={source} className="h-5 w-5 shrink-0 object-contain text-muted-foreground" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{source.name}</span>
        <span className="block truncate text-xs text-muted-foreground">{source.blurb}</span>
      </span>
      <span className="shrink-0 text-xs text-muted-foreground">{trailing}</span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </button>
  );
}

/**
 * One of the two ways a space can read something it does not already know.
 *
 * The address and the endpoint are the option itself. This preview does not
 * call either of them.
 */
export function CustomSourcePanel({
  source,
  slug,
}: {
  source: TomeSource;
  slug: string;
}) {
  const address = `https://example.com/tome/projects/${encodeURIComponent(slug)}/hooks/inbound`;
  return (
    <PanelShell
      title={source.name}
      description={source.blurb}
      titleAccessory={
        <SourceMark source={source} className="h-5 w-5 text-muted-foreground" />
      }
    >
      {source.id === "webhook" ? (
        <div className="space-y-3">
          <p className="text-sm leading-6 text-foreground">
            TOME gives this space an address. Whatever is posted there is written up as a page.
          </p>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Address
            </p>
            <p className="mt-1 break-all rounded-md border bg-muted/40 px-3 py-2 font-mono text-xs">
              {address}
            </p>
          </div>
          <SourceExample tour="custom-webhook" />
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm leading-6 text-foreground">
            Name the endpoint this space should call. The next read takes what comes back and writes it up.
          </p>
          <div>
            <label
              htmlFor="custom-api-endpoint"
              className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
            >
              Endpoint
            </label>
            <input
              id="custom-api-endpoint"
              type="url"
              inputMode="url"
              placeholder="https://example.com/v1/status"
              autoComplete="off"
              spellCheck={false}
              className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
          </div>
          <SourceExample tour="custom-api" />
        </div>
      )}
    </PanelShell>
  );
}

export function SourcesIndex({
  sources,
  onOpenSource,
  custom = CUSTOM_SOURCES,
}: {
  sources: SourceWithPages[];
  onOpenSource: (id: string) => void;
  custom?: readonly TomeSource[];
}) {
  const connected = sources.filter(
    (entry) => !entry.source.unavailable && entry.count > 0,
  ).length;

  return (
    <PanelShell
      title="Sources"
      description="The systems this space reads from. Their material is mirrored page by page, and what is live — issues, tickets — stays where it is raised."
      titleAccessory={
        <span className="text-xs font-normal text-muted-foreground">
          {connected} connected
        </span>
      }
    >
      <div className="divide-y">
        {sources.map(({ source, count }) => (
          <SourceRow
            key={source.id}
            source={source}
            onOpen={() => onOpenSource(source.id)}
            trailing={
              source.unavailable ? (
                // Said plainly rather than shown as nought: nothing arrived
                // because nothing could, which a connected-but-empty source
                // is not.
                <span className="inline-flex items-center gap-1.5">
                  <Plug className="h-3.5 w-3.5" aria-hidden />
                  Not connected
                </span>
              ) : (
                <span className="tabular-nums">
                  {count} {count === 1 ? "page" : "pages"}
                </span>
              )
            }
          />
        ))}
      </div>

      {/* After the systems this space already knows. A webhook and an API
          are options a space adds for itself, so they sit in their own
          section rather than among GitHub and Confluence. */}
      <section className="mt-8">
        <h3 className="px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Custom
        </h3>
        <p className="mt-1 px-2 text-xs text-muted-foreground">
          Bring in something this space does not already know how to read.
        </p>
        <div className="mt-2 divide-y">
          {custom.map((source) => (
            <SourceRow
              key={source.id}
              source={source}
              onOpen={() => onOpenSource(source.id)}
              trailing="Option"
            />
          ))}
        </div>
      </section>
    </PanelShell>
  );
}

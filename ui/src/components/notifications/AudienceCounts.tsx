"use client";

import { NameHover } from "@/components/tome/NameHover";
import { FOLLOWER_NAMES, VIEWER_NAMES } from "@/components/tome/audience";

/**
 * How many follow the space, and how many have displayed the page.
 *
 * Both stay on the row. Resting on either count lists the names.
 */

const countClass =
  "cursor-default underline decoration-foreground/30 underline-offset-2 hover:decoration-foreground";

export function AudienceCounts() {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] text-muted-foreground">
      <NameHover names={FOLLOWER_NAMES}>
        <span tabIndex={0} className={countClass}>
          {FOLLOWER_NAMES.length} following
        </span>
      </NameHover>
      <NameHover names={VIEWER_NAMES}>
        <span tabIndex={0} className={countClass}>
          {VIEWER_NAMES.length} viewed
        </span>
      </NameHover>
    </span>
  );
}

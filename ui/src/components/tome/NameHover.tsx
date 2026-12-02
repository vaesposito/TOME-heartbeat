"use client";

import type { ReactElement } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * A count you can rest on. The names are the tooltip, not a second list.
 */
export function NameHover({
  names,
  children,
}: {
  names: readonly string[];
  children: ReactElement;
}) {
  if (names.length === 0) return children;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-56">
        <ul className="space-y-0.5 text-left text-xs font-normal normal-case">
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </TooltipContent>
    </Tooltip>
  );
}

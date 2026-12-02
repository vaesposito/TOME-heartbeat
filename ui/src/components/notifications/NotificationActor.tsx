"use client";

import { useEffect, useState } from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { readWelcome, WELCOME_EVENT, type WelcomeProfile } from "@/components/projects/welcome";
import { isReader, personByHandle } from "@/components/tome/people";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * The person a notification is from, as their portrait.
 *
 * The title of that portrait stays off the name. Resting on the picture
 * says who it is.
 */

export function NotificationActor({ name }: { name?: string | null }) {
  const [welcome, setWelcome] = useState<WelcomeProfile | null>(null);
  const person = name ? personByHandle(name) : null;
  const yours = person ? isReader(person.email || person.name) : false;

  useEffect(() => {
    if (!yours) return;
    const load = () => setWelcome(readWelcome());
    load();
    window.addEventListener(WELCOME_EVENT, load);
    return () => window.removeEventListener(WELCOME_EVENT, load);
  }, [yours]);

  if (!person?.avatar) return null;

  const avatar = yours && welcome?.avatar ? welcome.avatar : person.avatar;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span aria-label={person.name} className="mt-0.5 inline-flex shrink-0">
          <WelcomeAvatar
            id={avatar}
            photo={yours ? welcome?.photo : null}
            className="h-7 w-7"
          />
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom">{person.name}</TooltipContent>
    </Tooltip>
  );
}

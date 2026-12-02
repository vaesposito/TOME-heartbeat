"use client";

import { HomeCard } from "@/components/tome/home/HomeCard";
import { MEDALS, STREAK_VISITS, YOUR_MEDAL, medalById } from "@/components/tome/medals";

/**
 * Where the reader stands, and the one thing that would move them up.
 *
 * Silver is the tier this prototype signs them in on. Gold is the next one,
 * spelled out as the work a steward does, so the streak has somewhere to go.
 */
export function HomeMedal() {
  const current = medalById(YOUR_MEDAL);
  const gold = medalById("gold");

  return (
    <HomeCard title={`${current.label} medal`} icon={<span aria-hidden>{current.mark}</span>}>
      <p className="text-sm text-foreground">
        You used TOME {STREAK_VISITS} times this week. You&apos;re on a streak.
      </p>
      <p className="mt-2 text-sm">
        <span className="font-medium">To reach {gold.label} </span>
        <span className="text-muted-foreground">{gold.behavior}.</span>
      </p>
      <ul className="mt-3 space-y-1">
        {MEDALS.map((medal) => {
          const here = medal.id === current.id;
          return (
            <li
              key={medal.id}
              className={here ? "text-sm font-medium text-foreground" : "text-xs text-muted-foreground"}
            >
              <span aria-hidden>{medal.mark}</span> {medal.label}
              {here ? " · you are here" : ` · ${medal.persona}`}
            </li>
          );
        })}
      </ul>
    </HomeCard>
  );
}

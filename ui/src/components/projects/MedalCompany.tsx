"use client";

import { useEffect, useRef, useState } from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { gateNear, GATES, RACE_LENGTH, startRace, stepRace, type RaceState } from "@/components/projects/medal-race";
import { medalById, type MedalTier } from "@/components/tome/medals";
import { sameMedal, type Person } from "@/components/tome/people";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * Who else holds the medal you just reached, and a short race against one of them.
 *
 * The race is a trail of gates. Jump yours. They jump theirs, and miss two.
 */

const STARS: ReadonlyArray<readonly [number, number]> = [
  [8, 10],
  [30, 6],
  [70, 14],
  [88, 8],
  [14, 48],
  [46, 40],
  [78, 52],
];

export function MedalCompany({
  tier,
  youAvatar,
  youPhoto,
}: {
  tier: MedalTier;
  youAvatar: string | null;
  youPhoto: string | null;
}) {
  const others = sameMedal(tier);
  const label = medalById(tier).label;
  const [open, setOpen] = useState(false);
  const [rival, setRival] = useState<Person | null>(null);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen((current) => !current);
          setRival(null);
        }}
        className="text-sm font-medium text-foreground underline decoration-foreground/40 underline-offset-2 hover:decoration-foreground"
      >
        See who else has {label}
      </button>
      {open && !rival ? (
        others.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No one else has {label} yet.</p>
        ) : (
          <ul className="mt-2 space-y-1">
            {others.map((person) => (
              <li key={person.email} className="flex items-center gap-2 py-1">
                <WelcomeAvatar id={person.avatar} className="h-7 w-7 shrink-0" />
                <span className="min-w-0 flex-1 truncate text-sm">{person.name}</span>
                <button
                  type="button"
                  aria-label={`Race ${person.name}`}
                  onClick={() => setRival(person)}
                  className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  Race
                </button>
              </li>
            ))}
          </ul>
        )
      ) : null}
      <Dialog open={rival !== null} onOpenChange={(next) => { if (!next) setRival(null); }}>
        {rival ? (
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Race {rival.name}</DialogTitle>
              <DialogDescription>Arrows jump the gates.</DialogDescription>
            </DialogHeader>
            <MedalRace
              rival={rival}
              youAvatar={youAvatar || "rune"}
              youPhoto={youPhoto}
              onBack={() => setRival(null)}
            />
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}

function MedalRace({
  rival,
  youAvatar,
  youPhoto,
  onBack,
}: {
  rival: Person;
  youAvatar: string;
  youPhoto: string | null;
  onBack: () => void;
}) {
  const [race, setRace] = useState<RaceState>(() => startRace(rival.name));
  const jump = useRef(false);

  useEffect(() => {
    if (race.done) return;
    const id = window.setInterval(() => {
      const hop = jump.current;
      jump.current = false;
      setRace((current) => stepRace(current, hop));
    }, 70);
    return () => window.clearInterval(id);
  }, [race.done, rival.name]);

  function hop() {
    if (race.done) return;
    jump.current = true;
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === " " || event.key.startsWith("Arrow")) {
        event.preventDefault();
        hop();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [race.done]);

  const outcome =
    race.winner === "you"
      ? "You got there first."
      : race.winner === "them"
        ? `${rival.name} got there first.`
        : race.winner === "tie"
          ? "You finished together."
          : null;

  return (
    <div className="mt-1">
      <div className="flex justify-end">
        <button type="button" onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground">
          Back
        </button>
      </div>
      <div className="relative mt-2 h-28 overflow-hidden rounded-lg bg-[#07090E]">
        {STARS.map(([x, y]) => (
          <span
            key={`${x}-${y}`}
            className="absolute h-0.5 w-0.5 rounded-full bg-[#E8EEF8]"
            style={{ left: `${x}%`, top: y }}
          />
        ))}
        <Lane name={rival.name} avatar={rival.avatar} racer={race.them} top />
        <Lane name="You" avatar={youAvatar} photo={youPhoto} racer={race.you} />
      </div>
      <div className="mt-2 flex items-center gap-2">
        {outcome ? (
          <p className="text-sm" aria-live="polite">
            {outcome}
          </p>
        ) : (
          <button
            type="button"
            onClick={hop}
            className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            Jump
          </button>
        )}
        {outcome ? (
          <button
            type="button"
            onClick={() => setRace(startRace(rival.name))}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
          >
            Race again
          </button>
        ) : (
          <span className="text-xs text-muted-foreground">
            {gateNear(race.you.progress) ? "A gate is close." : "Arrows jump the gates."}
          </span>
        )}
      </div>
    </div>
  );
}

function Lane({
  name,
  avatar,
  photo,
  racer,
  top = false,
}: {
  name: string;
  avatar: string;
  photo?: string | null;
  racer: RaceState["you"];
  top?: boolean;
}) {
  return (
    <div className={`absolute inset-x-0 h-1/2 ${top ? "top-0" : "bottom-0"}`}>
      <span className="absolute inset-x-0 bottom-1 h-px bg-[#F8FBFF]/20" />
      {GATES.map((at) => {
        const x = 28 + (at - racer.progress) * 4;
        if (x < -12 || x > 520) return null;
        return (
          <span
            key={at}
            className="absolute bottom-1 h-4 w-1.5 rounded-sm bg-[#F6D7A8]"
            style={{ left: x }}
          />
        );
      })}
      <span
        className="absolute bottom-1 left-4"
        style={{ transform: `translateY(${-racer.y * 3}px)` }}
        aria-hidden="true"
      >
        <WelcomeAvatar id={avatar} photo={photo} className="h-6 w-6" />
      </span>
      <span className="sr-only">
        {name} {Math.min(RACE_LENGTH, Math.round(racer.progress))}
      </span>
    </div>
  );
}

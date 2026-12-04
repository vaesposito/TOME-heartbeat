"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { WelcomeAvatar } from "@/components/projects/WelcomeAvatar";
import { gateNear, GATES, RACE_LENGTH, startRace, stepRace, type RaceState } from "@/components/projects/medal-race";
import { medalById, type MedalTier } from "@/components/tome/medals";
import { sameMedal, type Person } from "@/components/tome/people";
import { TOUR_STATE_KEY } from "@/components/tour/tour";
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

/** The walkthrough card sits outside this dialog, so a press on it must not close the race. */
function raceStaysForTour(event: { preventDefault: () => void }): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.sessionStorage.getItem(TOUR_STATE_KEY);
    if (!raw) return;
    if ((JSON.parse(raw) as { tour?: string }).tour === "heartbeat") event.preventDefault();
  } catch {
    // A tour that cannot be read is not one to hold the race open for.
  }
}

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
        data-tour="medal-company"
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
                <span className="min-w-0 flex-1 truncate text-sm">
                  {person.name}
                  {person.roles.length > 0 ? (
                    <span className="text-muted-foreground">
                      {" "}
                      · {person.roles[0].role}
                    </span>
                  ) : null}
                </span>
                <button
                  type="button"
                  aria-label={`Race ${person.name}`}
                  data-tour="medal-race"
                  data-tour-undo="medal-race-dismiss"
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
          <DialogContent
            className="max-w-3xl"
            style={{ width: "min(56rem, calc(100vw - 2rem))", maxWidth: "56rem" }}
            dismissTour="medal-race-dismiss"
            onPointerDownOutside={raceStaysForTour}
            onFocusOutside={raceStaysForTour}
            onInteractOutside={raceStaysForTour}
          >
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

const BURSTS: ReadonlyArray<{ left: string; top: string; delay: string; color: string }> = [
  { left: "22%", top: "24%", delay: "0s", color: "#F6D7A2" },
  { left: "70%", top: "18%", delay: "0.28s", color: "#7EB6FF" },
  { left: "46%", top: "36%", delay: "0.55s", color: "#FFF7E8" },
  { left: "80%", top: "46%", delay: "0.82s", color: "#F6D7A2" },
  { left: "30%", top: "58%", delay: "1.05s", color: "#9CC4F0" },
];

/** Sparks when you finish first. The sentence under the track still says so. */
function Fireworks() {
  const [motion, setMotion] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setMotion(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  if (!motion) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      <style>{`
        @keyframes tome-spark {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--spark-x), var(--spark-y)) scale(0.2); opacity: 0; }
        }
      `}</style>
      {BURSTS.map((burst) => (
        <span key={`${burst.left}-${burst.top}`} className="absolute" style={{ left: burst.left, top: burst.top }}>
          {Array.from({ length: 8 }, (_, ray) => {
            const angle = (ray / 8) * Math.PI * 2;
            return (
              <span
                key={ray}
                className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full"
                style={{
                  background: burst.color,
                  animation: "tome-spark 1.1s ease-out infinite",
                  animationDelay: burst.delay,
                  ["--spark-x" as string]: `${Math.cos(angle) * 42}px`,
                  ["--spark-y" as string]: `${Math.sin(angle) * 32}px`,
                }}
              />
            );
          })}
        </span>
      ))}
    </div>
  );
}

/** Move the runners on the track. The portraits stay mounted. */
function paintLane(root: HTMLElement | null, racer: RaceState["you"]) {
  if (!root) return;
  const width = root.clientWidth || 640;
  const px = Math.max(8, (width - 96) / 36);
  const hop = Math.min(72, root.clientHeight * 0.42);
  const runner = root.querySelector<HTMLElement>("[data-runner]");
  if (runner) runner.style.transform = `translateY(${-(racer.y / 12) * hop}px)`;
  root.querySelectorAll<HTMLElement>("[data-gate]").forEach((gate) => {
    const at = Number(gate.dataset.gate);
    gate.style.transform = `translateX(${64 + (at - racer.progress) * px}px)`;
  });
  const reading = root.querySelector<HTMLElement>("[data-reading]");
  if (reading) reading.textContent = `${reading.dataset.name} ${Math.min(RACE_LENGTH, Math.round(racer.progress))}`;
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
  const race = useRef<RaceState>(startRace(rival.name));
  const jump = useRef(false);
  const youLane = useRef<HTMLDivElement>(null);
  const themLane = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const [outcome, setOutcome] = useState<string | null>(null);

  useEffect(() => {
    if (outcome) return;
    let frame = 0;
    let last = 0;
    let wait = 0;
    const loop = (now: number) => {
      frame = window.requestAnimationFrame(loop);
      if (last === 0) last = now;
      wait += Math.min(50, now - last);
      last = now;
      while (wait >= 70 && !race.current.done) {
        wait -= 70;
        const hop = jump.current;
        jump.current = false;
        race.current = stepRace(race.current, hop);
      }
      paintLane(themLane.current, race.current.them);
      paintLane(youLane.current, race.current.you);
      if (hint.current) {
        hint.current.textContent = gateNear(race.current.you.progress)
          ? "A gate is close."
          : "Arrows jump the gates.";
      }
      if (!race.current.done) return;
      const winner = race.current.winner;
      setOutcome(
        winner === "you"
          ? "You got there first."
          : winner === "them"
            ? `${rival.name} got there first.`
            : "You finished together.",
      );
    };
    frame = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frame);
  }, [outcome, rival.name]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (race.current.done) return;
      if (event.key === " " || event.key.startsWith("Arrow")) {
        event.preventDefault();
        jump.current = true;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function hop() {
    if (race.current.done) return;
    jump.current = true;
  }

  return (
    <div className="mt-1" data-tour="medal-race-board">
      <div className="flex justify-end">
        <button type="button" onClick={onBack} className="text-xs text-muted-foreground hover:text-foreground">
          Back
        </button>
      </div>
      <div className="relative mt-2 h-80 overflow-hidden rounded-lg bg-[#07090E]">
        {STARS.map(([x, y]) => (
          <span
            key={`${x}-${y}`}
            className="absolute h-0.5 w-0.5 rounded-full bg-[#E8EEF8]"
            style={{ left: `${x}%`, top: `${y}%` }}
          />
        ))}
        <Lane laneRef={themLane} name={rival.name} avatar={rival.avatar} top />
        <Lane laneRef={youLane} name="You" avatar={youAvatar} photo={youPhoto} />
        {outcome === "You got there first." ? <Fireworks /> : null}
      </div>
      <div className="mt-3 flex items-center gap-2">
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
            onClick={() => {
              race.current = startRace(rival.name);
              setOutcome(null);
            }}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:text-foreground"
          >
            Race again
          </button>
        ) : (
          <span ref={hint} className="text-xs text-muted-foreground">
            Arrows jump the gates.
          </span>
        )}
      </div>
    </div>
  );
}

function Lane({
  laneRef,
  name,
  avatar,
  photo,
  top = false,
}: {
  laneRef: RefObject<HTMLDivElement | null>;
  name: string;
  avatar: string;
  photo?: string | null;
  top?: boolean;
}) {
  return (
    <div ref={laneRef} className={`absolute inset-x-0 h-1/2 ${top ? "top-0" : "bottom-0"}`}>
      <span className="absolute inset-x-3 bottom-3 h-px bg-[#F8FBFF]/20" />
      {GATES.map((at) => (
        <span
          key={at}
          data-gate={at}
          className="absolute bottom-3 left-0 h-8 w-2 rounded-sm bg-[#F6D7A8]"
        />
      ))}
      <span data-runner className="absolute bottom-3 left-6" aria-hidden="true">
        <WelcomeAvatar id={avatar} photo={photo} className="h-12 w-12" />
      </span>
      <span className="sr-only" data-reading data-name={name}>
        {name} 0
      </span>
    </div>
  );
}

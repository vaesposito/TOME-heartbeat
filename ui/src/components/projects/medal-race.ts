/**
 * A short race against one other person.
 *
 * Gates cross the trail. Jump one and you clear it. Miss it and you lose
 * a moment. The other runner jumps on their own, and misses twice.
 */

export const RACE_LENGTH = 100;

export const GATES = [18, 34, 50, 66, 82];

const SPEED = 1.15;
const GRAVITY = 1.35;
const JUMP_V = 5.2;
const STUN = 12;
const CLEAR = 3;

export interface Racer {
  progress: number;
  y: number;
  vy: number;
  down: number;
}

export interface RaceState {
  you: Racer;
  them: Racer;
  tick: number;
  done: boolean;
  winner: "you" | "them" | "tie" | null;
  /** Gate indexes the other runner does not jump. */
  skip: number[];
}

function fresh(): Racer {
  return { progress: 0, y: 0, vy: 0, down: 0 };
}

export function startRace(name: string): RaceState {
  const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const first = hash % GATES.length;
  const second = (first + 2) % GATES.length;
  return {
    you: fresh(),
    them: fresh(),
    tick: 0,
    done: false,
    winner: null,
    skip: [first, second],
  };
}

/** A gate is close enough that a jump now clears it. */
export function gateNear(progress: number): boolean {
  return GATES.some((at) => at - progress > 2 && at - progress < 5.5);
}

function move(racer: Racer, jump: boolean): Racer {
  if (racer.down > 0) return { ...racer, down: racer.down - 1 };
  if (racer.y <= 0 && jump) {
    return { ...racer, y: JUMP_V, vy: JUMP_V - GRAVITY, progress: racer.progress + SPEED };
  }
  const y = Math.max(0, racer.y + racer.vy);
  return {
    ...racer,
    y,
    vy: y === 0 ? 0 : racer.vy - GRAVITY,
    progress: racer.progress + SPEED,
  };
}

function stumble(racer: Racer): Racer {
  const gate = GATES.find((at) => Math.abs(racer.progress - at) < 1.4 && racer.y < CLEAR);
  if (gate === undefined) return racer;
  return { ...racer, progress: gate + 2.2, y: 0, vy: 0, down: STUN };
}

function themJump(racer: Racer, skip: number[]): boolean {
  if (racer.y > 0 || racer.down > 0) return false;
  return GATES.some(
    (at, index) => !skip.includes(index) && at - racer.progress > 3 && at - racer.progress < 5.2,
  );
}

export function stepRace(state: RaceState, jump: boolean): RaceState {
  if (state.done) return state;
  const you = stumble(move(state.you, jump));
  const them = stumble(move(state.them, themJump(state.them, state.skip)));
  const tick = state.tick + 1;
  const finished = you.progress >= RACE_LENGTH || them.progress >= RACE_LENGTH || tick > 240;
  if (!finished) return { ...state, you, them, tick };
  const winner =
    you.progress === them.progress ? "tie" : you.progress > them.progress ? "you" : "them";
  return { ...state, you, them, tick, done: true, winner };
}

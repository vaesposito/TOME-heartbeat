import { useId, type ReactNode } from "react";

import type { MedalTier } from "@/components/tome/medals";

/**
 * Drawn in the same family as the cube: a dark field, a glass body, and
 * warm light. Avatars, medals, and the streak are scenes, not icons.
 */

const STARS: ReadonlyArray<readonly [number, number]> = [
  [8, 12],
  [18, 7],
  [70, 10],
  [74, 24],
  [10, 70],
  [68, 72],
  [6, 36],
  [74, 48],
];

function Stars({ color = "#E8EEF8" }: { color?: string }) {
  return (
    <>
      {STARS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill={color} opacity="0.8" />
      ))}
    </>
  );
}

function Cube({
  uid,
  glow,
  children,
}: {
  uid: string;
  glow: string;
  children?: ReactNode;
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7FAFC" />
          <stop offset="100%" stopColor="#8EABC8" />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1A3E6E" />
          <stop offset="60%" stopColor="#3B78C4" />
          <stop offset="100%" stopColor="#0C1C30" />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6D7A8" />
          <stop offset="50%" stopColor="#D4843C" />
          <stop offset="100%" stopColor="#3A2416" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="80" height="80" rx="18" fill="#07090E" />
      <Stars />
      <polygon points="40,14 63,26 40,38 17,26" fill={`url(#${uid}-top)`} />
      <polygon points="17,26 40,38 40,64 17,52" fill={`url(#${uid}-left)`} />
      <polygon points="40,38 63,26 63,52 40,64" fill={`url(#${uid}-right)`} />
      <polyline
        points="17,26 40,14 63,26 63,52 40,64 17,52 17,26"
        fill="none"
        stroke="#F8FBFF"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
      <g filter={`url(#${uid}-glow)`}>{children}</g>
      <rect x="33" y="32" width="5" height="20" rx="1" fill={glow} />
      <rect x="42" y="32" width="5" height="20" rx="1" fill={glow} />
      <rect x="33" y="32" width="14" height="5" rx="1" fill="#07090E" opacity="0.55" />
    </>
  );
}

function Field() {
  return (
    <>
      <rect width="80" height="80" rx="18" fill="#07090E" />
      <Stars />
    </>
  );
}

function Glass({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-top`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F7FAFC" />
        <stop offset="100%" stopColor="#8EABC8" />
      </linearGradient>
      <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1A3E6E" />
        <stop offset="60%" stopColor="#3B78C4" />
        <stop offset="100%" stopColor="#0C1C30" />
      </linearGradient>
      <linearGradient id={`${uid}-right`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F6D7A8" />
        <stop offset="50%" stopColor="#D4843C" />
        <stop offset="100%" stopColor="#3A2416" />
      </linearGradient>
      <filter id={`${uid}-glow`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="1.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

/**
 * Six legends in the cube's glass. A wyrm, an energy blade, a cowl, a sword
 * in stone, a starship, and a ring with a light set in the band.
 */
function Portrait({ id, uid }: { id: string; uid: string }) {
  const left = `url(#${uid}-left)`;
  const right = `url(#${uid}-right)`;
  const top = `url(#${uid}-top)`;
  const glow = `url(#${uid}-glow)`;
  switch (id) {
    case "rune":
      return (
        <>
          <polygon points="8,46 20,14 28,30 18,20 34,36 30,54" fill={left} />
          <polygon points="16,64 32,46 48,42 46,70 20,74" fill={right} />
          <polygon points="38,34 74,44 66,58 40,56" fill={top} />
          <polygon points="46,56 70,54 64,66 44,62" fill={right} />
          <polygon points="48,54 68,52 64,56 48,57" fill="#07090E" />
          <polygon points="40,34 34,12 50,32" fill="#F8FBFF" fillOpacity="0.9" />
          <polygon points="46,36 44,20 56,34" fill={left} />
          <circle cx="58" cy="46" r="2.6" fill="#07090E" />
          <circle cx="58.8" cy="45.4" r="1.2" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "comet":
      return (
        <>
          <rect x="36" y="8" width="8" height="42" rx="4" fill="#EAF4FF" filter={glow} />
          <rect x="38" y="10" width="4" height="38" rx="2" fill="#7EB6FF" />
          <rect x="24" y="48" width="32" height="5" rx="1.5" fill={top} />
          <rect x="34" y="53" width="12" height="14" rx="1.5" fill={left} />
          <rect x="33" y="67" width="14" height="5" rx="1.5" fill={right} />
          <circle cx="40" cy="62" r="1.6" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "visor":
      return (
        <>
          <polygon points="40,24 14,34 18,72 40,62" fill={left} />
          <polygon points="40,24 66,34 62,72 40,62" fill={right} />
          <ellipse cx="40" cy="34" rx="16" ry="16" fill={top} />
          <path d="M26 32 Q40 24 54 32 L54 36 Q40 30 26 36 Z" fill="#07090E" />
          <rect x="28" y="36" width="8" height="3.5" rx="1" fill="#F6D7A8" filter={glow} />
          <rect x="44" y="36" width="8" height="3.5" rx="1" fill="#F6D7A8" filter={glow} />
          <polygon points="40,48 46,54 40,60 34,54" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "helm":
      return (
        <>
          <polygon points="26,62 40,56 54,62 50,74 30,74" fill={left} />
          <polygon points="40,56 54,62 50,74 40,70" fill={right} />
          <rect x="37" y="52" width="6" height="8" rx="1" fill={left} />
          <polygon points="40,8 45,46 40,48 35,46" fill={top} />
          <rect x="38.5" y="16" width="3" height="26" rx="0.6" fill="#F6D7A8" filter={glow} />
          <polygon points="22,44 58,44 56,52 24,52" fill={right} />
          <circle cx="40" cy="48" r="2.2" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "quark":
      return (
        <>
          <rect x="12" y="46" width="20" height="6" rx="3" fill={left} />
          <rect x="48" y="46" width="20" height="6" rx="3" fill={right} />
          <circle cx="14" cy="49" r="2.2" fill="#F6D7A8" filter={glow} />
          <circle cx="66" cy="49" r="2.2" fill="#F6D7A8" filter={glow} />
          <polygon points="26,46 36,34 38,34 30,50" fill={left} />
          <polygon points="54,46 44,34 42,34 50,50" fill={right} />
          <ellipse cx="40" cy="32" rx="18" ry="8" fill={top} />
          <ellipse cx="40" cy="32" rx="7" ry="3" fill={left} />
          <polygon points="34,38 46,38 44,48 36,48" fill={left} />
          <circle cx="40" cy="42" r="2" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "bolt":
      return (
        <>
          <ellipse cx="40" cy="64" rx="18" ry="4" fill="#F8FBFF" fillOpacity="0.14" />
          <ellipse cx="40" cy="44" rx="24" ry="16" fill={right} />
          <ellipse cx="40" cy="42" rx="24" ry="15" fill={left} />
          <ellipse cx="40" cy="42" rx="13" ry="8" fill="#07090E" />
          <ellipse cx="40" cy="40" rx="16" ry="9" fill="none" stroke={top} strokeWidth="1.6" />
          <ellipse cx="40" cy="34" rx="9" ry="2.4" fill="#F8FBFF" fillOpacity="0.55" />
          <polygon points="40,26 46,34 40,40 34,34" fill="#F6D7A8" filter={glow} />
        </>
      );
    default:
      return <Cube uid={uid} glow="#F6D7A2" />;
  }
}

export function IllustratedAvatar({ id }: { id: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <>
      <Glass uid={uid} />
      <Field />
      <Portrait id={id} uid={uid} />
    </>
  );
}

const METAL: Record<MedalTier, { light: string; mid: string; dark: string; ribbon: string }> = {
  bronze: { light: "#F3C99A", mid: "#C4844A", dark: "#6B3E1E", ribbon: "#8C4E28" },
  silver: { light: "#F8FAFC", mid: "#C5CED6", dark: "#6B7680", ribbon: "#8B97A3" },
  gold: { light: "#FFF3C4", mid: "#E6B84E", dark: "#8A6416", ribbon: "#A97820" },
  diamond: { light: "#F0FDFF", mid: "#7DD3FC", dark: "#155E75", ribbon: "#0E7490" },
};

export function MedalArt({
  tier,
  className,
}: {
  tier: MedalTier;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const metal = METAL[tier];
  return (
    <svg viewBox="0 0 72 88" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-disc`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={metal.light} />
          <stop offset="45%" stopColor={metal.mid} />
          <stop offset="100%" stopColor={metal.dark} />
        </linearGradient>
        <linearGradient id={`${uid}-shine`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M24 4 H36 L30 28 H22 Z" fill={metal.ribbon} />
      <path d="M36 4 H48 L50 28 H32 Z" fill={metal.dark} />
      <circle cx="36" cy="52" r="26" fill="#07090E" />
      <circle cx="36" cy="52" r="23" fill={`url(#${uid}-disc)`} filter={`url(#${uid}-glow)`} />
      <circle cx="36" cy="52" r="16" fill="none" stroke="#07090E" strokeOpacity="0.35" strokeWidth="1.2" />
      <polygon points="36,42 44,47 36,52 28,47" fill={metal.light} opacity="0.9" />
      <polygon points="28,47 36,52 36,64 28,58" fill={metal.mid} />
      <polygon points="36,52 44,47 44,58 36,64" fill={metal.dark} />
      <ellipse cx="30" cy="46" rx="7" ry="4" fill={`url(#${uid}-shine)`} />
      {tier === "diamond" ? (
        <polygon points="36,40 42,52 36,64 30,52" fill="none" stroke="#F0FDFF" strokeWidth="0.8" />
      ) : null}
    </svg>
  );
}

export function StreakArt({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  // Three visits this week. The path climbs through them and fades where it has not been walked.
  const walked = "M 24 102 C 48 102 58 98 78 96 C 112 90 142 76 176 68 C 220 58 252 50 286 46";
  const ahead = "M 286 46 C 314 42 328 36 344 30";
  const lights: ReadonlyArray<readonly [number, number, number]> = [
    [78, 96, 4.2],
    [176, 68, 5],
    [286, 46, 6.2],
  ];
  return (
    <svg viewBox="0 0 360 128" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101826" />
          <stop offset="100%" stopColor="#07090E" />
        </linearGradient>
        <linearGradient id={`${uid}-lit`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C9A36A" />
          <stop offset="55%" stopColor="#F6D7A2" />
          <stop offset="100%" stopColor="#FFF7E8" />
        </linearGradient>
        <radialGradient id={`${uid}-ground`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1A2A40" />
          <stop offset="100%" stopColor="#1A2A40" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="360" height="128" rx="18" fill={`url(#${uid}-sky)`} />
      <ellipse cx="180" cy="108" rx="150" ry="28" fill={`url(#${uid}-ground)`} />
      <circle cx="40" cy="22" r="0.8" fill="#D6DEEA" />
      <circle cx="92" cy="16" r="0.6" fill="#D6DEEA" />
      <circle cx="154" cy="26" r="0.7" fill="#9CC4F0" />
      <circle cx="214" cy="14" r="0.8" fill="#D6DEEA" />
      <circle cx="268" cy="24" r="0.6" fill="#F6D7A2" />
      <circle cx="322" cy="18" r="0.8" fill="#D6DEEA" />
      <path
        d={ahead}
        fill="none"
        stroke="#8AA0B8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1.5 7"
        opacity="0.85"
      />
      <path
        d={walked}
        fill="none"
        stroke="#F6D7A2"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.16"
      />
      <path
        d={walked}
        fill="none"
        stroke={`url(#${uid}-lit)`}
        strokeWidth="2.75"
        strokeLinecap="round"
        filter={`url(#${uid}-glow)`}
      />
      {lights.map(([x, y, r]) => (
        <g key={`${x}-${y}`} filter={`url(#${uid}-glow)`}>
          <circle cx={x} cy={y} r={r + 3.5} fill="#F6D7A2" opacity="0.22" />
          <circle cx={x} cy={y} r={r} fill="#FFF7E8" />
          <circle cx={x} cy={y} r={r * 0.45} fill="#F6D7A2" />
        </g>
      ))}
    </svg>
  );
}

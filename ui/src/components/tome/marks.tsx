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

function Emblem({ id }: { id: string }) {
  switch (id) {
    case "rune":
      return (
        <polygon
          points="40,20 50,26 50,38 40,44 30,38 30,26"
          fill="none"
          stroke="#5EEAD4"
          strokeWidth="1.6"
        />
      );
    case "comet":
      return (
        <path
          d="M22 58 C34 48 46 36 58 18"
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      );
    case "visor":
      return <path d="M24 30 H56" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" />;
    case "helm":
      return (
        <path
          d="M28 24 L40 16 L52 24"
          fill="none"
          stroke="#FDBA74"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      );
    case "quark":
      return (
        <ellipse
          cx="40"
          cy="24"
          rx="12"
          ry="4"
          fill="none"
          stroke="#C4B5FD"
          strokeWidth="1.4"
        />
      );
    case "bolt":
      return <polygon points="46,16 36,28 42,28 34,40 50,26 43,26" fill="#FDE047" />;
    default:
      return null;
  }
}

const GLOW: Record<string, string> = {
  rune: "#5EEAD4",
  comet: "#FDE68A",
  visor: "#67E8F9",
  helm: "#FDBA74",
  quark: "#C4B5FD",
  bolt: "#FDE047",
};

export function IllustratedAvatar({ id }: { id: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Cube uid={uid} glow={GLOW[id] ?? "#F6D7A2"}>
      <Emblem id={id} />
    </Cube>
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
  return (
    <svg viewBox="0 0 360 108" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-tail`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F6D7A2" stopOpacity="0.15" />
          <stop offset="40%" stopColor="#F6D7A2" />
          <stop offset="100%" stopColor="#FFF7E8" />
        </linearGradient>
        <filter id={`${uid}-glow`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="360" height="108" rx="18" fill="#07090E" />
      <Stars color="#D6DEEA" />
      <circle cx="300" cy="22" r="0.8" fill="#F6D7A2" />
      <circle cx="250" cy="86" r="0.8" fill="#9CC4F0" />
      <g transform="translate(16,14) scale(0.95)">
        <Cube uid={`${uid}-cube`} glow="#F6D7A2" />
      </g>
      <g filter={`url(#${uid}-glow)`}>
        <path
          d="M92 70 C140 70 160 36 210 36 C250 36 270 58 328 28"
          fill="none"
          stroke={`url(#${uid}-tail)`}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="168" cy="46" r="5" fill="#F6D7A2" />
        <circle cx="230" cy="40" r="5.5" fill="#FFE7C2" />
        <circle cx="328" cy="28" r="7" fill="#FFF7E8" />
        <circle cx="328" cy="28" r="3" fill="#F6D7A2" />
      </g>
    </svg>
  );
}

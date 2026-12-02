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

/** Six portraits in the cube's glass, each a different object. */
function Portrait({ id, uid }: { id: string; uid: string }) {
  const left = `url(#${uid}-left)`;
  const right = `url(#${uid}-right)`;
  const top = `url(#${uid}-top)`;
  const glow = `url(#${uid}-glow)`;
  switch (id) {
    case "rune":
      return (
        <>
          <path d="M40 8 V16" stroke="#F8FBFF" strokeOpacity="0.7" strokeWidth="1.2" />
          <polygon points="30,16 50,16 47,22 33,22" fill={top} />
          <polygon points="28,24 40,22 40,58 24,52" fill={left} />
          <polygon points="40,22 52,24 56,52 40,58" fill={right} />
          <ellipse cx="40" cy="40" rx="4" ry="8" fill="#F6D7A8" filter={glow} />
          <rect x="30" y="56" width="20" height="4" rx="1" fill={top} />
        </>
      );
    case "comet":
      return (
        <>
          <ellipse
            cx="40"
            cy="42"
            rx="30"
            ry="10"
            fill="none"
            stroke="#F6D7A8"
            strokeOpacity="0.8"
            strokeWidth="1.2"
            transform="rotate(-16 40 42)"
          />
          <circle cx="40" cy="42" r="15" fill={left} />
          <path d="M40 27 A15 15 0 0 1 40 57 A10 15 0 0 0 40 27 Z" fill={right} />
          <circle cx="64" cy="30" r="2.4" fill="#FFF7E8" filter={glow} />
        </>
      );
    case "visor":
      return (
        <>
          <polygon points="16,30 28,26 30,66 14,66" fill={left} />
          <polygon points="52,26 64,30 66,66 50,66" fill={right} />
          <path d="M28 28 Q40 6 52 28" fill="none" stroke="#F8FBFF" strokeWidth="2" />
          <rect x="34" y="34" width="12" height="32" rx="2" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "helm":
      return (
        <>
          <polygon points="40,8 40,72 24,34" fill={left} />
          <polygon points="40,8 56,34 40,72" fill={right} />
          <polyline
            points="24,34 40,8 56,34 40,72 24,34"
            fill="none"
            stroke="#F8FBFF"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <rect x="38" y="28" width="4" height="28" rx="1" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "quark":
      return (
        <>
          <ellipse
            cx="40"
            cy="42"
            rx="28"
            ry="11"
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="1.3"
            transform="rotate(-22 40 42)"
          />
          <circle cx="40" cy="42" r="11" fill={left} />
          <circle cx="46" cy="38" r="5" fill={right} />
          <circle cx="62" cy="28" r="2.6" fill="#F6D7A8" filter={glow} />
        </>
      );
    case "bolt":
      return (
        <>
          <rect x="38" y="12" width="4" height="40" rx="2" fill="#FDE047" filter={glow} />
          <ellipse cx="40" cy="36" rx="8" ry="3" fill={top} />
          <ellipse cx="40" cy="46" rx="13" ry="4" fill={left} />
          <ellipse cx="40" cy="56" rx="18" ry="5" fill={right} />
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

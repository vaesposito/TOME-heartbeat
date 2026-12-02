import {
  WELCOME_AVATARS,
  type WelcomeAvatar as WelcomeAvatarSpec,
} from "@/components/projects/welcome";

/** One of the greeting portraits, drawn rather than loaded. */
export function WelcomeAvatar({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const avatar = WELCOME_AVATARS.find((entry) => entry.id === id);
  if (!avatar) return null;
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="40" fill={avatar.ground} />
      <ellipse cx="40" cy="78" rx="26" ry="18" fill={avatar.cloth} />
      <Hair avatar={avatar} />
      <circle cx="40" cy="38" r="15" fill={avatar.skin} />
      <circle cx="34.2" cy="37" r="1.5" fill="#3C2A24" />
      <circle cx="45.8" cy="37" r="1.5" fill="#3C2A24" />
      <path
        d="M35 43.5 Q40 47 45 43.5"
        fill="none"
        stroke="#C47868"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {avatar.hairStyle === "bangs" && (
        <>
          <circle cx="33" cy="41.5" r="0.7" fill="#E09A78" />
          <circle cx="47" cy="41.5" r="0.7" fill="#E09A78" />
        </>
      )}
    </svg>
  );
}

function Hair({ avatar }: { avatar: WelcomeAvatarSpec }) {
  const fill = avatar.hair;
  switch (avatar.hairStyle) {
    case "crop":
      return <path d="M25 36 Q26 20 40 18 Q56 20 55 36 Q50 28 40 27 Q30 28 25 36 Z" fill={fill} />;
    case "long":
      return (
        <path
          d="M24 40 Q22 16 40 14 Q60 16 56 42 L58 62 Q52 58 48 62 L46 44 Q40 36 34 44 L32 64 Q26 58 22 64 Z"
          fill={fill}
        />
      );
    case "bun":
      return (
        <>
          <circle cx="40" cy="16" r="7" fill={fill} />
          <path d="M26 38 Q28 22 40 20 Q54 22 54 38 Q48 30 40 29 Q32 30 26 38 Z" fill={fill} />
        </>
      );
    case "curls":
      return (
        <>
          <circle cx="28" cy="30" r="7" fill={fill} />
          <circle cx="40" cy="22" r="8" fill={fill} />
          <circle cx="52" cy="30" r="7" fill={fill} />
          <circle cx="24" cy="40" r="6" fill={fill} />
          <circle cx="56" cy="40" r="6" fill={fill} />
        </>
      );
    case "bangs":
      return (
        <path
          d="M24 40 Q24 18 40 16 Q58 18 56 40 Q54 28 48 30 Q44 22 40 30 Q36 22 32 30 Q26 28 24 40 Z"
          fill={fill}
        />
      );
    case "side":
      return (
        <path
          d="M22 44 Q20 18 42 16 Q62 20 54 36 Q48 26 40 28 Q30 24 26 34 Q34 30 28 46 Z"
          fill={fill}
        />
      );
  }
}

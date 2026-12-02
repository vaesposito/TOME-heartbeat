import { safePhoto, UPLOAD_AVATAR } from "@/components/projects/welcome";

/**
 * One of the greeting portraits, drawn rather than loaded.
 *
 * An uploaded picture is accepted only after it has been redrawn as a small
 * JPEG, so the header never points at a file the reader handed over whole.
 */
export function WelcomeAvatar({
  id,
  photo,
  className,
}: {
  id: string;
  photo?: string | null;
  className?: string;
}) {
  const uploaded = id === UPLOAD_AVATAR ? safePhoto(photo) : null;
  if (uploaded) {
    return (
      <img
        src={uploaded}
        alt=""
        className={`rounded-full object-cover ${className ?? ""}`}
      />
    );
  }
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <Portrait id={id} />
    </svg>
  );
}

/** A dark disc with a rim, so the mark holds on a light page and a dark one. */
function Ground() {
  return <circle cx="40" cy="40" r="38" fill="#141821" stroke="#5C677A" strokeWidth="2" />;
}

function Portrait({ id }: { id: string }) {
  switch (id) {
    case "rune":
      return (
        <>
          <Ground />
          <polygon
            points="40,16 58,27 58,53 40,64 22,53 22,27"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="3"
          />
          <polygon points="40,30 49,40 40,50 31,40" fill="#FBBF24" />
        </>
      );
    case "comet":
      return (
        <>
          <Ground />
          <path
            d="M16 60 C32 52 44 38 58 20"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="60" cy="18" r="8" fill="#F8FAFC" />
          <circle cx="60" cy="18" r="3.5" fill="#FBBF24" />
        </>
      );
    case "visor":
      return (
        <>
          <Ground />
          <path d="M18 34 H62" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M16 44 H64" fill="none" stroke="#22D3EE" strokeWidth="10" strokeLinecap="round" />
          <circle cx="30" cy="44" r="2.6" fill="#ECFEFF" />
          <circle cx="50" cy="44" r="2.6" fill="#ECFEFF" />
        </>
      );
    case "helm":
      return (
        <>
          <Ground />
          <path
            d="M24 30 L40 16 L56 30 L56 48 Q40 64 24 48 Z"
            fill="#1E293B"
            stroke="#E2E8F0"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M40 16 V26" fill="none" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 40 H50" fill="none" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "quark":
      return (
        <>
          <Ground />
          <ellipse cx="40" cy="40" rx="24" ry="9" fill="none" stroke="#A78BFA" strokeWidth="2.5" />
          <ellipse
            cx="40"
            cy="40"
            rx="24"
            ry="9"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2.5"
            transform="rotate(60 40 40)"
          />
          <ellipse
            cx="40"
            cy="40"
            rx="24"
            ry="9"
            fill="none"
            stroke="#F472B6"
            strokeWidth="2.5"
            transform="rotate(120 40 40)"
          />
          <circle cx="40" cy="40" r="4" fill="#F8FAFC" />
        </>
      );
    case "bolt":
      return (
        <>
          <Ground />
          <polygon points="46,12 26,44 38,44 30,68 58,32 44,32" fill="#FACC15" />
        </>
      );
    default:
      return <Ground />;
  }
}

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

function Portrait({ id }: { id: string }) {
  switch (id) {
    case "nibbles":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FDE7D2" />
          <polygon points="18,28 28,8 36,26" fill="#E07A3D" />
          <polygon points="62,28 52,8 44,26" fill="#E07A3D" />
          <circle cx="40" cy="42" r="18" fill="#F4A259" />
          <ellipse cx="40" cy="48" rx="8" ry="6" fill="#FFF6EE" />
          <circle cx="34" cy="40" r="1.6" fill="#3C2A24" />
          <circle cx="46" cy="40" r="1.6" fill="#3C2A24" />
          <circle cx="40" cy="46" r="1.4" fill="#3C2A24" />
        </>
      );
    case "hoot":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E7F0F4" />
          <ellipse cx="28" cy="18" rx="8" ry="10" fill="#8A6A4A" />
          <ellipse cx="52" cy="18" rx="8" ry="10" fill="#8A6A4A" />
          <circle cx="40" cy="44" r="18" fill="#F4EFE6" />
          <circle cx="33" cy="42" r="6" fill="#FFF" />
          <circle cx="47" cy="42" r="6" fill="#FFF" />
          <circle cx="33" cy="42" r="2.4" fill="#3C2A24" />
          <circle cx="47" cy="42" r="2.4" fill="#3C2A24" />
          <polygon points="36,50 44,50 40,56" fill="#E0A040" />
        </>
      );
    case "capy":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#F6E6C8" />
          <ellipse cx="24" cy="30" rx="6" ry="4" fill="#A86B32" />
          <ellipse cx="56" cy="30" rx="6" ry="4" fill="#A86B32" />
          <ellipse cx="40" cy="46" rx="20" ry="16" fill="#C68642" />
          <ellipse cx="40" cy="50" rx="10" ry="7" fill="#F3D2A6" />
          <circle cx="33" cy="44" r="1.5" fill="#3C2A24" />
          <circle cx="47" cy="44" r="1.5" fill="#3C2A24" />
          <path d="M36 52 Q40 54 44 52" fill="none" stroke="#6B4423" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case "paws":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#FDE8E8" />
          <path d="M40 22 L58 70 L40 58 L22 70 Z" fill="#E23D3D" />
          <circle cx="40" cy="36" r="14" fill="#F2C7A0" />
          <path d="M28 34 Q40 28 52 34 Q40 40 28 34 Z" fill="#F2D048" />
          <circle cx="35" cy="38" r="1.5" fill="#3C2A24" />
          <circle cx="45" cy="38" r="1.5" fill="#3C2A24" />
          <path d="M36 43 Q40 46 44 43" fill="none" stroke="#C47868" strokeWidth="1.3" strokeLinecap="round" />
        </>
      );
    case "bandit":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E6E7EA" />
          <circle cx="40" cy="44" r="16" fill="#8A8F98" />
          <path d="M24 40 Q32 34 40 40 Q48 34 56 40 Q52 48 40 46 Q28 48 24 40 Z" fill="#3A3A3A" />
          <circle cx="33" cy="41" r="2.2" fill="#FFF" />
          <circle cx="47" cy="41" r="2.2" fill="#FFF" />
          <circle cx="40" cy="50" r="1.6" fill="#3C2A24" />
          <path d="M22 58 Q40 70 58 58" fill="none" stroke="#3D4C9E" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "toad":
      return (
        <>
          <circle cx="40" cy="40" r="40" fill="#E5F6DF" />
          <path d="M40 24 L56 68 L40 56 L24 68 Z" fill="#3D4C9E" />
          <circle cx="40" cy="40" r="15" fill="#6BBF59" />
          <circle cx="32" cy="34" r="5" fill="#F4EFE6" />
          <circle cx="48" cy="34" r="5" fill="#F4EFE6" />
          <circle cx="32" cy="34" r="2" fill="#3C2A24" />
          <circle cx="48" cy="34" r="2" fill="#3C2A24" />
          <path d="M34 46 Q40 52 46 46" fill="none" stroke="#2E6B28" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="40,18 43,26 40,24 37,26" fill="#F2D048" />
        </>
      );
    default:
      return <circle cx="40" cy="40" r="40" fill="#E7E5E4" />;
  }
}

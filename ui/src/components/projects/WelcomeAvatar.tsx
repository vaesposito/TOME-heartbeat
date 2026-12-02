import { safePhoto, UPLOAD_AVATAR } from "@/components/projects/welcome";
import { IllustratedAvatar } from "@/components/tome/marks";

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
      <IllustratedAvatar id={id} />
    </svg>
  );
}

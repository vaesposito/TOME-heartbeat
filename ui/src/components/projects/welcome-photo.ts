import { safePhoto } from "@/components/projects/welcome";

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp"]);

/**
 * Redraw an uploaded picture as a small JPEG.
 *
 * The original file is never kept. Drawing it onto a canvas and reading a
 * JPEG back is what drops anything that is not a picture, including an SVG.
 */
export async function portraitFromFile(file: File): Promise<string | null> {
  if (!ALLOWED.has(file.type) || file.size > 2_000_000) return null;
  if (typeof createImageBitmap !== "function") return null;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const scale = Math.max(64 / bitmap.width, 64 / bitmap.height);
  const width = bitmap.width * scale;
  const height = bitmap.height * scale;
  ctx.fillStyle = "#F4EFE6";
  ctx.fillRect(0, 0, 64, 64);
  ctx.drawImage(bitmap, (64 - width) / 2, (64 - height) / 2, width, height);
  bitmap.close?.();
  return safePhoto(canvas.toDataURL("image/jpeg", 0.72));
}

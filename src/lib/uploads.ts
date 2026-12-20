import "server-only";
import { Asset } from "./models";

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"];

/** Stores an uploaded image in MongoDB and returns its URL, or null when no file was chosen. */
export async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!ALLOWED.includes(file.type)) throw new Error("Images must be PNG, JPEG, WebP, GIF or AVIF.");
  if (file.size > MAX_BYTES) throw new Error("Images must be 4 MB or smaller.");
  const data = Buffer.from(await file.arrayBuffer());
  const asset = await Asset.create({ contentType: file.type, data, size: file.size });
  return `/api/assets/${asset._id}`;
}

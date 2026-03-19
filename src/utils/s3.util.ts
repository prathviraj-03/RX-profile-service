import { extname } from "path";
import { randomUUID } from "crypto";

export function buildS3Key(userId: string, originalFilename: string): string {
  const ext = extname(originalFilename).toLowerCase() || ".pdf";
  const safeExt = ext.startsWith(".") ? ext : `.${ext}`;
  const fileName = `${randomUUID()}${safeExt}`;
  return `users/${userId}/resumes/${fileName}`;
}

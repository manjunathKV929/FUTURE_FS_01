import fs from "node:fs";
import path from "node:path";

export interface PublicAssetStatus {
  profileImageSrc: string | null;
  resumePdfHref: string | null;
}

const PROFILE_IMAGE_CANDIDATES = [
  "/images/profile.webp",
  "/images/profile.jpg",
  "/images/profile.jpeg",
  "/images/profile.png",
] as const;

const RESUME_PDF_CANDIDATES = [
  "/resume/Manjunath-Vernekar-Resume.pdf",
  "/resume.pdf",
] as const;

/**
 * Inspects public/ on the server so optional owner assets (photograph & resume PDF)
 * are only rendered when the underlying file exists and is non-empty.
 */
export function getPublicAssetStatus(): PublicAssetStatus {
  const publicDir = path.join(process.cwd(), "public");

  let profileImageSrc: string | null = null;
  for (const candidate of PROFILE_IMAGE_CANDIDATES) {
    const filePath = path.join(publicDir, candidate.replace(/^\//, ""));
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 0) {
      profileImageSrc = candidate;
      break;
    }
  }

  let resumePdfHref: string | null = null;
  for (const candidate of RESUME_PDF_CANDIDATES) {
    const filePath = path.join(publicDir, candidate.replace(/^\//, ""));
    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 0) {
      resumePdfHref = candidate;
      break;
    }
  }

  return {
    profileImageSrc,
    resumePdfHref,
  };
}

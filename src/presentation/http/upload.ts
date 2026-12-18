import { randomBytes } from "node:crypto";
import path from "node:path";
import multer from "multer";
import type { UploadedMedia } from "../../application/ports.js";

const MIME_BY_EXT: Record<string, { mime: string; kind: UploadedMedia["kind"] }> = {
  ".jpg": { mime: "image/jpeg", kind: "image" },
  ".jpeg": { mime: "image/jpeg", kind: "image" },
  ".png": { mime: "image/png", kind: "image" },
  ".webp": { mime: "image/webp", kind: "image" },
  ".heic": { mime: "image/heic", kind: "image" },
  ".mp4": { mime: "video/mp4", kind: "video" },
  ".m4v": { mime: "video/mp4", kind: "video" },
  ".mov": { mime: "video/quicktime", kind: "video" },
  ".webm": { mime: "video/webm", kind: "video" },
  ".3gp": { mime: "video/3gpp", kind: "video" },
  ".mkv": { mime: "video/x-matroska", kind: "video" },
  ".m4a": { mime: "audio/mp4", kind: "audio" },
  ".aac": { mime: "audio/aac", kind: "audio" },
  ".mp3": { mime: "audio/mpeg", kind: "audio" },
  ".wav": { mime: "audio/wav", kind: "audio" },
  ".ogg": { mime: "audio/ogg", kind: "audio" },
  ".oga": { mime: "audio/ogg", kind: "audio" },
};

const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/heic": ".heic",
  "video/mp4": ".mp4",
  "video/quicktime": ".mov",
  "video/webm": ".webm",
  "video/3gpp": ".3gp",
  "video/x-matroska": ".mkv",
  "audio/mp4": ".m4a",
  "audio/x-m4a": ".m4a",
  "audio/aac": ".aac",
  "audio/mpeg": ".mp3",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
  "audio/ogg": ".ogg",
  "audio/webm": ".webm",
};

export class UnsupportedMediaError extends Error {
  constructor(name: string) {
    super("Unsupported media type: " + name);
    this.name = "UnsupportedMediaError";
  }
}

function resolveType(file: Express.Multer.File): { ext: string; mime: string; kind: UploadedMedia["kind"] } | null {
  const ext = path.extname(file.originalname).toLowerCase();
  const byExt = MIME_BY_EXT[ext];
  if (byExt) return { ext: ext === ".jpeg" ? ".jpg" : ext, ...byExt };
  const mimeExt = EXT_BY_MIME[file.mimetype.toLowerCase()];
  if (mimeExt) {
    const known = MIME_BY_EXT[mimeExt]!;
    const kind = file.mimetype.startsWith("video/") ? "video" : file.mimetype.startsWith("audio/") ? "audio" : known.kind;
    return { ext: mimeExt, mime: file.mimetype.toLowerCase(), kind };
  }
  return null;
}

export function createUploader(uploadsDir: string, maxUploadMb: number): multer.Multer {
  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
      const type = resolveType(file);
      if (!type) return cb(new UnsupportedMediaError(file.originalname), "");
      cb(null, "media_" + Date.now().toString(36) + "_" + randomBytes(8).toString("hex") + type.ext);
    },
  });
  return multer({
    storage,
    limits: { fileSize: Math.round(maxUploadMb * 1024 * 1024), files: 20, fields: 10, fieldSize: 20_000 },
    fileFilter: (_req, file, cb) => {
      if (resolveType(file)) cb(null, true);
      else cb(new UnsupportedMediaError(file.originalname));
    },
  });
}

export function toUploadedMedia(file: Express.Multer.File): UploadedMedia {
  const type = resolveType(file);
  return {
    path: file.path,
    url: "/uploads/" + path.basename(file.filename),
    mimeType: type?.mime ?? file.mimetype,
    kind: type?.kind ?? "other",
  };
}

export const SAFE_UPLOAD_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/;

export const SERVABLE_UPLOAD_TYPES: Record<string, string> = {
  ...Object.fromEntries(Object.entries(MIME_BY_EXT).map(([ext, v]) => [ext, v.mime])),
};

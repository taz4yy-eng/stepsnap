import { createHash, timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";

function digest(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function presentedKey(req: Parameters<RequestHandler>[0]): string | null {
  const header = req.get("x-api-key")?.trim();
  if (header) return header;
  const auth = req.get("authorization") ?? "";
  const match = /^Bearer\s+(\S+)\s*$/i.exec(auth);
  return match?.[1] ?? null;
}

/** Protects every /sops* route when API_KEY is configured; a no-op otherwise. */
export function requireApiKey(apiKey: string | null): RequestHandler {
  const expected = apiKey ? digest(apiKey) : null;
  return (req, res, next) => {
    if (!expected || req.method === "OPTIONS" || !/^\/sops(\/|$)/.test(req.path)) {
      next();
      return;
    }
    const presented = presentedKey(req);
    if (presented && timingSafeEqual(digest(presented), expected)) {
      next();
      return;
    }
    res.setHeader("WWW-Authenticate", 'Bearer realm="stepsnap"');
    res.status(401).json({ error: { message: "Missing or invalid API key" } });
  };
}

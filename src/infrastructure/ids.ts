import { randomBytes } from "node:crypto";

const TOKEN_ALPHABET = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newSopId(): string {
  return "sop_" + randomBytes(8).toString("hex");
}

export function newRunId(): string {
  return "run_" + randomBytes(8).toString("hex");
}

export function newShareToken(length = 10): string {
  const bytes = randomBytes(length);
  return Array.from(bytes, (b) => TOKEN_ALPHABET[b % TOKEN_ALPHABET.length]).join("");
}

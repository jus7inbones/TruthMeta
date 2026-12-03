import crypto from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(crypto.scrypt);
const LEGACY_SALT = "metatruth-v010";
const KEY_LENGTH = 64;

export async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = await scrypt(String(password), salt, KEY_LENGTH);
  return `scrypt$${salt.toString("hex")}$${Buffer.from(derived).toString("hex")}`;
}

export function isLegacyPasswordHash(encoded) {
  return /^[a-f0-9]{128}$/i.test(String(encoded || ""));
}

export async function verifyPassword(password, encoded) {
  if (typeof encoded !== "string") return false;
  let salt, expected;
  const parts = encoded.split("$");
  if (parts.length === 3 && parts[0] === "scrypt" && /^[a-f0-9]{32}$/i.test(parts[1]) && /^[a-f0-9]{128}$/i.test(parts[2])) {
    salt = Buffer.from(parts[1], "hex");
    expected = Buffer.from(parts[2], "hex");
  } else if (isLegacyPasswordHash(encoded)) {
    salt = LEGACY_SALT;
    expected = Buffer.from(encoded, "hex");
  } else return false;
  const actual = Buffer.from(await scrypt(String(password), salt, KEY_LENGTH));
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export function isAllowedOrigin(origin, host, allowedOrigins) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;
  try {
    const parsed = new URL(origin);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.host === host;
  } catch { return false; }
}

export function validateAllowedOrigins(origins) {
  for (const origin of origins) {
    let parsed;
    try { parsed = new URL(origin); } catch { throw new Error("invalid_allowed_origin"); }
    if (!["http:", "https:", "chrome-extension:"].includes(parsed.protocol)) throw new Error("unsupported_allowed_origin_protocol");
    if (parsed.protocol === "chrome-extension:" && !/^[a-p]{32}$/.test(parsed.hostname)) throw new Error("invalid_chrome_extension_id");
    if (parsed.protocol === "chrome-extension:" && parsed.pathname !== "" && parsed.pathname !== "/") throw new Error("invalid_chrome_extension_origin");
  }
  return origins;
}
export class LoginRateLimiter {
  constructor({ limit = 5, windowMs = 15 * 60_000, lockMs = 15 * 60_000, clock = Date.now } = {}) {
    this.limit = limit; this.windowMs = windowMs; this.lockMs = lockMs; this.clock = clock; this.buckets = new Map();
  }
  check(key) {
    const now = this.clock(), bucket = this.buckets.get(key);
    if (!bucket) return { allowed: true, retryAfterMs: 0 };
    if (bucket.lockedUntil > now) return { allowed: false, retryAfterMs: bucket.lockedUntil - now };
    if (now - bucket.windowStartedAt >= this.windowMs || bucket.lockedUntil) {
      this.buckets.delete(key); return { allowed: true, retryAfterMs: 0 };
    }
    return { allowed: bucket.failures < this.limit, retryAfterMs: 0 };
  }
  fail(key) {
    const now = this.clock(); let bucket = this.buckets.get(key);
    if (!bucket || now - bucket.windowStartedAt >= this.windowMs || (bucket.lockedUntil && bucket.lockedUntil <= now)) {
      bucket = { failures: 0, windowStartedAt: now, lockedUntil: 0 };
    }
    bucket.failures += 1;
    if (bucket.failures >= this.limit) bucket.lockedUntil = now + this.lockMs;
    this.buckets.set(key, bucket); this.prune(now); return this.check(key);
  }
  clear(key) { this.buckets.delete(key); }
  prune(now = this.clock()) {
    for (const [key, bucket] of this.buckets) {
      if (bucket.lockedUntil <= now && now - bucket.windowStartedAt >= this.windowMs) this.buckets.delete(key);
    }
  }
}

// © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

// © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

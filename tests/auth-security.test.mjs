import test from "node:test";
import assert from "node:assert/strict";
import { scryptSync } from "node:crypto";
import { hashPassword, verifyPassword, isLegacyPasswordHash, LoginRateLimiter, isAllowedOrigin, validateAllowedOrigins } from "../portal/security.mjs";

test("new password hashes use unique random salts and verify safely", async () => {
  const a = await hashPassword("correct horse battery staple");
  const b = await hashPassword("correct horse battery staple");
  assert.notEqual(a, b);
  assert.match(a, /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/);
  assert.equal(await verifyPassword("correct horse battery staple", a), true);
  assert.equal(await verifyPassword("wrong password", a), false);
});

test("legacy fixed-salt hashes verify for one-time migration", async () => {
  const legacy = scryptSync("legacy-password", "metatruth-v010", 64).toString("hex");
  assert.equal(isLegacyPasswordHash(legacy), true);
  assert.equal(await verifyPassword("legacy-password", legacy), true);
  assert.equal(await verifyPassword("incorrect", legacy), false);
});

test("login rate limiter blocks after configured failures and expires lock", () => {
  let now = 1000;
  const limiter = new LoginRateLimiter({ limit: 3, windowMs: 10000, lockMs: 5000, clock: () => now });
  limiter.fail("ip|account"); limiter.fail("ip|account");
  assert.equal(limiter.check("ip|account").allowed, true);
  limiter.fail("ip|account");
  assert.equal(limiter.check("ip|account").allowed, false);
  now += 5001;
  assert.equal(limiter.check("ip|account").allowed, true);
});

test("successful login clears a limiter bucket", () => {
  const limiter = new LoginRateLimiter({ limit: 2, windowMs: 10000, lockMs: 5000 });
  limiter.fail("ip|account"); limiter.clear("ip|account");
  assert.equal(limiter.check("ip|account").allowed, true);
});

test("CORS accepts only the exact configured extension origin", () => {
  const id = "abcdefghijklmnopabcdefghijklmnop";
  const origin = "chrome-extension://" + id;
  const allowed = new Set([origin]);
  assert.equal(isAllowedOrigin(origin, "127.0.0.1:8787", allowed), true);
  assert.equal(isAllowedOrigin("chrome-extension://ponmlkjihgfedcbaponmlkjihgfedcba", "127.0.0.1:8787", allowed), false);
  assert.equal(isAllowedOrigin("https://evil.example", "127.0.0.1:8787", allowed), false);
  assert.equal(isAllowedOrigin("http://127.0.0.1:8787", "127.0.0.1:8787", allowed), true);
});

test("CORS rejects malformed Chrome extension IDs", () => {
  assert.throws(() => validateAllowedOrigins(new Set(["chrome-extension://NOT_AN_EXTENSION_ID"])), /invalid_chrome_extension_id/);
});

// © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

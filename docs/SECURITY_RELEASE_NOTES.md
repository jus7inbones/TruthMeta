# MetaTruth alpha security notes

## Implemented
- Require an explicit bootstrap administrator email and a password of at least 16 characters.
- Store new passwords using scrypt with a unique random 16-byte salt per account.
- Verify old fixed-salt hashes only for migration, then rehash after successful authentication.
- Throttle login failures by client IP and normalized account identifier. Five failures in a 15-minute window trigger a 15-minute lock.
- Return HTTP 429 with a Retry-After header while a login bucket is locked.
- CORS allows same-origin portal requests and exact allowlisted extension origins only.
- Validate Chrome extension origins against the 32-character a-p extension ID format.
- Limit JSON request bodies to 64 KiB.
- Use activeTab + scripting for user-clicked capture; no global content script or all-sites permission.
- Restrict extension network host access to the local portal on port 8787.
- Ignore runtime SQLite database, WAL, and SHM files in Git.

## Remaining limitations
- The login limiter is in-memory and resets on process restart; it is for a single-process local alpha only.
- The actual Chrome extension ID must be copied from chrome://extensions and configured in METATRUTH_ALLOWED_ORIGINS.
- The exact CORS handshake against the user's installed extension has not yet been verified.
- Existing legacy passwords are upgraded on successful login; accounts that never sign in remain on the legacy hash until authentication.
- API integration tests, session revocation, password reset, and full role authorization tests remain release tasks.
- Previously committed SQLite WAL data remains in Git history until an approved history rewrite is performed.

## Local setup
Node.js 22+ is required because the portal uses node:sqlite.

```bash
export METATRUTH_ADMIN_EMAIL='admin@example.invalid'
export METATRUTH_ADMIN_PASSWORD='use-a-unique-password-of-at-least-16-characters'
export METATRUTH_ALLOWED_ORIGINS='chrome-extension://YOUR_ACTUAL_EXTENSION_ID'
node portal/server.mjs
```

Do not commit a real environment file, admin password, signing key, SQLite database, WAL, SHM, or user evidence export.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

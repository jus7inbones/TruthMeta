# ALT Productions — portal

Description: Index of the Node.js portal, API, database, and authentication modules.

| File | Purpose | How to use or edit |
|---|---|---|
| db.mjs | Opens SQLite and initializes schema. | Keep runtime DB path configurable; never commit DB/WAL/SHM artifacts. |
| index.html | Portal landing page. | Keep scripts external and preserve accessibility. |
| portal.css | Portal styles. | Maintain the dark forensic theme and keyboard focus visibility. |
| portal.js | Portal frontend interactions. | Keep API errors visible and never assume UI state grants authorization. |
| security.mjs | Salted password hashing, legacy hash verification, login limiter, and CORS-origin validation. | Add unit tests before changing security behavior. |
| server.js | Legacy server entry point. | Confirm whether any deployment still references it before edits. |
| server.mjs | Active HTTP API and static portal server. | Keep auth, rate limits, CORS, and authorization server-side; cover routes with integration tests. |

The portal should bind to loopback for local alpha. Production requires HTTPS, persistent rate limiting, backup/restore, monitoring, and session revocation.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

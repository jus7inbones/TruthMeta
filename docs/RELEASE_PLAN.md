# MetaTruth release plan

This document defines the staged path from the current repository to a verified local alpha and then a production release.

## Phase 00 — Repository baseline
- [x] Inspect repository layout and current implementation.
- [x] Establish project purpose, product principles, and release checklist.
- [x] Create and merge the initial security-hardening PR.
- [x] Identify the committed SQLite runtime artifacts and assess exposure.

## Phase 01 — Baseline hardening
- [x] Remove fallback administrator credentials.
- [x] Replace wildcard CORS with exact origin configuration.
- [x] Add request-size handling and response security headers.
- [x] Ignore transient SQLite database files.

## Phase 02 — Authentication, capture permissions, and repository hygiene
- [x] Add random per-user password salts using scrypt.
- [x] Add login throttling by IP and normalized account.
- [x] Upgrade legacy fixed-salt hashes after successful login.
- [x] Restrict capture to toolbar popup click and active tab.
- [x] Remove global content script and broad website access.
- [x] Add CORS origin validation tests and exact extension-ID configuration.
- [x] Record database artifact history findings and history-cleanup recommendations.
- [ ] Verify actual extension ID from the installed Chrome extension.
- [ ] Verify CORS against that actual ID.
- [ ] Run full local portal integration and Chrome extension tests.

## Phase 03 — Release test and package
- [ ] Add API integration tests for login, lockout, sessions, cases, evidence, and role enforcement.
- [ ] Add CI workflow for Node and static release tests.
- [ ] Build and verify a distributable extension ZIP.
- [ ] Build and verify a local portal package.
- [ ] Produce a release report with test output and limitations.

## Phase 04 — Production readiness
- [ ] Move rate limiting to shared persistent storage for multi-instance deployment.
- [ ] Add session revocation/logout and password reset.
- [ ] Complete authorization and input-validation audit.
- [ ] Configure stable extension signing identity and Chrome Web Store packaging.
- [ ] Configure HTTPS, persistent database, backups, restore drills, monitoring, and rollback.
- [ ] Complete privacy, retention, and public-finding correction/appeal policies.

## Current release gate
Phase 02 implementation is in a pull request. Unit tests for the security helpers pass in a local Node 22 environment. The actual installed extension ID is not accessible from the connected browser session, so exact-origin CORS verification remains pending. No production deployment is authorized by this checklist.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

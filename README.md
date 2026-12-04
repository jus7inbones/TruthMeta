![MetaTruth documentation banner](assets/metatruth-title.svg)

# MetaTruth — Bones & Remedy

**Version:** 0.11.0-alpha  
**Status:** Security hardening / local alpha validation

**Bones investigates. Remedy reviews. Evidence prevails.**

MetaTruth is a human-reviewed research and evidence workspace. It captures source material only after a deliberate user action, preserves provenance, and supports review, appeals, and corrections. It does not claim absolute truth and does not classify missing evidence as proof of falsity.

## Current build

- **Current default-branch source ZIP:** [Download main](https://github.com/jus7inbones/TruthMeta/archive/refs/heads/main.zip)
- **Current development preview:** [Download this branch](https://github.com/jus7inbones/TruthMeta/archive/refs/heads/docs/phase-02-completion-audit.zip)
- **CI / packaged ZIP artifacts:** [MetaTruth GitHub Actions](https://github.com/jus7inbones/TruthMeta/actions/workflows/ci.yml)
- **Branch:** `docs/phase-02-completion-audit`
- **Current phase:** 02, authentication, capture permissions, and repository hygiene
- **Release state:** Not production-ready. Actual Chrome extension ID verification and full portal integration checks remain pending.

The branch ZIP is a GitHub source archive, not a signed Chrome Web Store package. The CI workflow will publish installable ZIP artifacts only after a successful run.

## Quick start

Requires Node.js 22 or later.

1. Install the extension from `extension/` using Chrome → `chrome://extensions` → Developer mode → Load unpacked.
2. Copy the extension ID shown on the extension card.
3. Configure the portal environment:

```bash
export METATRUTH_ADMIN_EMAIL='admin@example.invalid'
export METATRUTH_ADMIN_PASSWORD='use-a-unique-password-of-at-least-16-characters'
export METATRUTH_ALLOWED_ORIGINS='chrome-extension://YOUR_32_CHARACTER_EXTENSION_ID'
export PORT=8787
export BIND=127.0.0.1
node portal/server.mjs
```

4. Open the extension workspace, create/select a case, then use the toolbar popup's **Capture This Page** action. Capture runs only after that click and only against the active tab.
5. Keep the portal bound to loopback for alpha testing. Never expose this development server publicly.

The actual extension ID is intentionally not guessed. Verify it from your own `chrome://extensions` installation, then use that exact value in `METATRUTH_ALLOWED_ORIGINS`.

## Security model

- New password hashes use scrypt with a fresh random 16-byte salt.
- Existing fixed-salt hashes are verified on successful login and upgraded to the new format.
- Login attempts are throttled by both client IP and normalized account identifier.
- CORS allows same-origin portal requests and explicitly configured extension origins only.
- Extension page access uses `activeTab` and `scripting`; there is no global content script and no `<all_urls>` permission.
- Network access is restricted to the local portal host and port.
- Evidence submission, public reporting, and findings require human review.

The in-memory rate limiter is intended for a single-process local alpha. A production multi-instance deployment needs a shared persistent limiter and edge protection.

## Project map

- `extension/`: Chrome Manifest V3 UI, toolbar capture, local state, and portal client.
- `portal/`: Node HTTP API, SQLite schema, authentication, and static portal UI.
- `tests/`: Node tests for password hashing, legacy migration, rate limiting, and CORS policy.
- `docs/`: release notes, folder map, database-history audit, and phase plan.
- `skills/`: curated engineering and creative skill references.
- `assets/`: documentation artwork.
- `.github/workflows/`: CI checks and alpha ZIP packaging.
- `src/`: supplied brand/source assets.

See [docs/FOLDER_STRUCTURE.txt](docs/FOLDER_STRUCTURE.txt), [docs/RELEASE_PLAN.md](docs/RELEASE_PLAN.md), and [docs/DATABASE_HISTORY_AUDIT.md](docs/DATABASE_HISTORY_AUDIT.md).

## Validation

```bash
npm test
npm run test:release
npm run check
```

Unit tests cover security helpers. They do not prove the full browser-to-portal flow; Chrome integration, actual extension-origin verification, and production deployment checks remain separate gates.

## Evidence policy

Finding states: **Supported**, **Contradicted**, **Unverified**, **Disputed**, and **Needs Review**. Preserve counterevidence, correction history, and appeals. Do not publish private contact details or unreviewed allegations. Sending third-party reports requires explicit human approval.

## License

No open-source license has been selected. All rights remain reserved unless a license is added.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

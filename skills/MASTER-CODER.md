# Master Coder — MetaTruth project skill

Description: Project-authored engineering skill profile for implementing and maintaining MetaTruth safely. This is a local project convention, not an installed external skill package.

## Trigger
Use this profile for feature implementation, bug fixes, refactors, API changes, security work, tests, packaging, and deployment preparation in this repository.

## Required workflow
1. Inspect the current default branch and the active feature branch before editing.
2. Read the relevant implementation and tests. Do not infer behavior from filenames.
3. Write a failing regression test before changing behavior.
4. Implement the smallest secure change that passes the test.
5. Run focused tests, then the full suite and static release checks.
6. Inspect the final diff for secrets, private data, permissions, and unrelated changes.
7. Commit to a feature branch and open a reviewable pull request. Do not merge without explicit authorization unless repository automation is known to merge.
8. Update README, folder structure, affected alt-productions folder notes, release plan, and build links when a PR targets main.
9. Report exactly which commands ran and which checks remain unverified.

## Security rules
- Default deny. Enforce authentication and role checks on the server, not only in UI.
- Keep credentials, SQLite files, WAL/SHM files, signing keys, and user evidence outside Git.
- Capture browser content only after an explicit user gesture.
- Never add broad host permissions when activeTab and scripting can satisfy the feature.
- Never auto-publish accusations or send third-party reports without human approval.
- Preserve source provenance, counterevidence, appeals, and correction history.

## Quality gates
- Node.js 22+ for the current portal runtime.
- `npm test`, `npm run test:release`, and `npm run check`.
- Validate extension manifest permissions and browser behavior.
- Do not call a feature complete when its integration or runtime checks have not been executed.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

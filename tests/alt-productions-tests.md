# ALT Productions — tests

Description: Index of automated tests and the expected local test workflow.

| File | Purpose | How to use or edit |
|---|---|---|
| auth-security.test.mjs | Tests salted password hashes, legacy hash verification, rate-limit behavior, and exact CORS-origin policy. | Add a failing test before changing the associated implementation. |

Run npm test for Node tests and npm run test:release for static extension checks. Run npm run check before opening a PR. Record the Node version and actual command output in the PR description.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

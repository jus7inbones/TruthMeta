# ALT Productions — .github/workflows

Description: Index of GitHub Actions workflow files and how to maintain them.

| File | Purpose | How to use or edit |
|---|---|---|
| ci.yml | Runs Node security tests, static extension checks, syntax validation, manifest validation, and produces ZIP artifacts. | Keep permissions read-only, pin action versions deliberately, and never place secrets in workflow output. |

The workflow runs for pushes and pull requests targeting main, and can also be started manually from GitHub Actions. Artifact downloads are available from the successful workflow run for 14 days.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

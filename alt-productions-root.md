# ALT Productions — repository root

Description: Index of root-level TruthMeta project files, their purpose, and safe editing instructions.

| File | Purpose | How to use or edit |
|---|---|---|
| .env.example | Safe environment template. | Copy values into a local shell or secret manager. Never commit actual secrets. |
| .gitignore | Prevents runtime data and secret files entering Git. | Add new local-only paths when new runtime data is introduced. |
| README.md | Main project overview and quick start. | Keep version, phase, source archive link, and validation commands current. |
| index.js | Legacy root entry point. | Do not change startup behavior without confirming the active deployment entrypoint. |
| package.json | Node engine and test commands. | Update scripts when test or build commands change. |
| test_release.py | Static extension release assertions. | Add a test before changing permission or packaging rules. |
| .github/ | GitHub Actions automation and workflow documentation. | Keep CI least-privileged and secret-free. |
| assets/ | Documentation and brand artwork. | Preserve source assets and their ownership. |
| docs/ | Release, security, and audit documentation. | Update the folder map and phase status with each release PR. |
| extension/ | Chrome Manifest V3 client. | Keep permissions minimal and capture user initiated. |
| portal/ | Node API and SQLite data model. | Keep live data out of Git. |
| skills/ | Agent skill references and project conventions. | Reference installed skills; do not claim unavailable skills are installed. |
| src/ | Supplied source artwork. | Preserve original assets. |
| tests/ | Automated regression tests. | Write a failing test before changing behavior. |

The active portal entrypoint is portal/server.mjs. SQLite runtime files belong outside version control.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

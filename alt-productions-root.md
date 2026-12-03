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
| alt-productions-root.md | This root index. | Update whenever root files change in a PR to main. |

The active portal entrypoint is portal/server.mjs. SQLite runtime files belong outside version control.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

# ALT Productions — extension

Description: Index of the MetaTruth Chrome Manifest V3 extension.

| File | Purpose | How to use or edit |
|---|---|---|
| admin.html | Remedy/admin extension page. | Edit structure and external script references; keep scripts out of inline HTML. |
| admin.js | Admin page rendering and review actions. | Add tests for changes to review decisions. |
| claim-comparison.js | Claim comparison helper. | Keep logic deterministic and test changes. |
| evidence-normalizer.js | Normalizes captured evidence fields. | Preserve source URL and capture provenance. |
| manifest.json | Manifest V3 permissions, popup, service worker, and local portal host access. | Keep permissions minimal; never add all-sites access for capture. |
| popup.html | Toolbar popup with capture control. | The capture button must remain a direct user gesture. |
| popup.js | Injects a one-time capture function into the active tab and submits evidence. | Use activeTab + scripting; handle restricted browser pages gracefully. |
| portal-api.js | Local portal API client. | Keep the portal URL constrained to the configured local host in alpha. |
| service-worker.js | Extension background state and audit chain. | Do not add automatic page scraping or hidden tab access. |
| source-scoring.js | Source quality scoring helper. | Keep scoring transparent and explainable. |
| theme.css | Extension UI theme. | Maintain contrast, focus states, and responsive popup layout. |
| workspace.html | Investigator workspace markup. | Keep scripts external and capture permission out of this page. |
| workspace.js | Case creation/selection and workspace behavior. | Preserve active case state in extension storage. |

Capture requires a deliberate toolbar-popup click. There is no global content script and no all-sites host permission.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

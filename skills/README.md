# MetaTruth project skill registry

This folder records agent skills and project conventions relevant to MetaTruth. Skill URIs point to installed ChatGPT/Codex skill packages; this registry does not copy or redistribute their full instruction files.

## Core engineering and API
- skills://plugins/agent-skills/using-agent-skills — select the right workflow.
- skills://plugins/agent-skills/test-driven-development — failing test first, implementation, verification.
- skills://plugins/agent-skills/security-and-hardening — authentication, sessions, input, and secrets.
- skills://plugins/agent-skills/api-and-interface-design — API boundaries and contracts.
- skills://plugins/agent-skills/source-driven-development — verify behavior against authoritative docs.
- skills://plugins/agent-skills/spec-driven-development — decompose feature requirements.
- skills://plugins/agent-skills/documentation-and-adrs — record architecture and interface decisions.
- skills://plugins/agent-skills/observability-and-instrumentation — logs, metrics, and operational visibility.
- skills://plugins/agent-skills/shipping-and-launch — release gates and rollback planning.

## BareBones / Master Coder workflow

Project-authored profiles: [MASTER-CODER.md](MASTER-CODER.md) and [JUSTINBONES.md](JUSTINBONES.md).
- skills://plugins/barebones-openai-skills/deliver-and-verify — carry code changes through real-surface verification.
- skills://plugins/barebones-openai-skills/durable-test-collateral — preserve regression tests with deliverables.
- skills://plugins/barebones-openai-skills/browser-app-delivery — runnable browser application handoff.
- skills://plugins/agent-skills/frontend-ui-engineering — production UI and accessibility.
- skills://plugins/barebones-openai-skills/css-a11y — CSS accessibility and focus behavior.

The Master Coder profile is the project convention: use TDD, keep changes on feature branches, review security boundaries, never claim unrun tests passed, and update folder documentation and release links in every PR to main.

The JustinBones profile is the project-owner/brand convention: preserve Bones/Remedy naming, the dark forensic visual language, and BareBones copyright. Do not imply a finding is true solely because the product labels it so.

## Figma
- skills://plugins/figma/figma-use — prerequisite for Figma file inspection/editing actions.
- skills://plugins/figma/figma-generate-design — compose product UI into Figma.
- skills://plugins/figma/figma-code-workflows — import or sync the code project with Figma.
- skills://plugins/figma/figma-generate-library — design tokens and component libraries.
- skills://plugins/figma/figma-spec — product specifications in Figma.

## ALT Multiverse
Optional cross-project references:
- skills://plugins/barebones-openai-skills/alt-author
- skills://plugins/barebones-openai-skills/alt-canon-curator
- skills://plugins/barebones-openai-skills/alt-continuity-auditor
- skills://plugins/barebones-openai-skills/alt-production-bible
- skills://plugins/barebones-openai-skills/alt-source-archivist
- skills://plugins/barebones-openai-skills/alt-vault-librarian
- skills://plugins/barebones-openai-skills/alt-wiki-editor

These do not change MetaTruth's evidence standards or import ALT canon into public findings.

## Unreal Engine 5
Optional wider-toolchain references, not application dependencies:
- skills://plugins/barebones-openai-skills/ue5-architecture
- skills://plugins/barebones-openai-skills/ue5-auto-assistant
- skills://plugins/barebones-openai-skills/ue5-blueprint-workflow
- skills://plugins/barebones-openai-skills/ue5-cpp-gameplay
- skills://plugins/barebones-openai-skills/ue5-debug-validation
- skills://plugins/barebones-openai-skills/ue5-development
- skills://plugins/barebones-openai-skills/ue5-module-router
- skills://plugins/barebones-openai-skills/ue5-performance-packaging
- skills://plugins/barebones-openai-skills/ue5-ui-umg-slate
- skills://plugins/barebones-openai-skills/ue5-save-load-replication
- skills://plugins/barebones-openai-skills/ue5-world-interaction
- skills://plugins/barebones-openai-skills/ue5-pcg-building

## Obsidian
- skills://plugins/barebones-openai-skills/obsidian-markdown
- skills://plugins/barebones-openai-skills/obsidian-bases
- skills://plugins/barebones-openai-skills/obsidian-cli
- skills://plugins/barebones-openai-skills/json-canvas

## Not available as installed skill packages
No installed skill package with the exact names Master Coder or JustinBones was found in the available skill catalog. Their conventions are documented here as project profiles rather than falsely presented as installed packages.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

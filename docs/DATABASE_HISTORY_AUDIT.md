# Database artifact and Git history audit

## Scope
Reviewed Git history for SQLite runtime artifacts under `portal/data/`, including original upload commit `92aac4dcf24c05a6504e57375fd9ed3ee72c306f` from 2026-10-24.

## Findings

| Artifact | Recorded size |
|---|---:|
| `portal/data/metatruth.db` | 4,096 bytes |
| `portal/data/metatruth.db-wal` | 391,432 bytes |
| `portal/data/metatruth.db-shm` | 32,768 bytes |

A limited printable-string scan of the committed binary artifacts found:
- Two distinct email-like strings in the WAL file. Literal values are intentionally not reproduced.
- SQLite schema/table markers for `users`, `sessions`, `cases`, `evidence`, `appeals`, `reports`, and `audit`.
- Field-name markers including `password_hash`, `token_hash`, `source_url`, `excerpt`, `report_text`, `recipient`, and `payload_json`.
- Long hexadecimal strings consistent with stored hash material.

This is enough to classify the committed WAL as **potentially sensitive account and application data**. The scan did not establish whether real passwords, usable session credentials, private user records, or personal evidence content were present. A printable-string scan is not a complete SQLite forensic examination and cannot prove the artifacts contained no sensitive information.

## Current repository state
The database, WAL, and SHM artifacts are no longer present in the current `main` tree. They remain reachable from earlier Git history unless that history is rewritten. `.gitignore` prevents future accidental additions but does not erase old blobs.

## Recommended response
1. Treat credentials represented in the old database as potentially exposed.
2. If the database was used with real accounts, rotate affected passwords and revoke all existing sessions.
3. Review the original database in a trusted local environment for personal data and evidence records before deciding whether notifications are required.
4. Rewrite repository history with `git filter-repo` or an equivalent approved tool to remove all three paths, then force-push rewritten branches and tags.
5. Coordinate the rewrite with anyone who cloned the repository. Existing clones and forks may retain old blobs.
6. Keep live SQLite files, WAL files, SHM files, backups, and exports outside the Git working tree.

## Suggested history cleanup procedure

Do this only after backing up the repository and coordinating a maintenance window. This operation rewrites commit IDs across all branches and tags:

```bash
git clone --mirror https://github.com/jus7inbones/TruthMeta.git TruthMeta-history-cleanup.git
cd TruthMeta-history-cleanup.git
git bundle create ../TruthMeta-pre-filter.bundle --all
git filter-repo --force \\
  --path portal/data/metatruth.db \\
  --path portal/data/metatruth.db-wal \\
  --path portal/data/metatruth.db-shm \\
  --invert-paths
git remote add origin https://github.com/jus7inbones/TruthMeta.git
git push --force --mirror origin
```

After rewriting, verify all refs and confirm the three paths no longer appear in any reachable commit. Collaborators must reclone or carefully reset their local branches. A force-push is intentionally not performed by this phase.

## Why history was not rewritten automatically
History rewriting changes commit IDs and can disrupt collaborators, open pull requests, releases, and forks. This phase records the exposure and remediation plan but does not force-push rewritten history without an owner-approved maintenance window.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

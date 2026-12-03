# ALT Productions — portal/data

Description: Explains the runtime SQLite data directory and its version-control policy.

This folder is reserved for the local SQLite database and transient SQLite WAL/SHM files created by the portal. These are runtime artifacts, not source code.

| File pattern | Purpose | How to use or edit |
|---|---|---|
| *.db | Persistent local application database. | Created by the portal. Never commit it. |
| *.db-wal | SQLite write-ahead log. | Managed by SQLite. Never commit or manually edit it. |
| *.db-shm | SQLite shared-memory coordination file. | Managed by SQLite. Never commit or manually edit it. |

Use METATRUTH_DB_PATH to store valuable test or production data outside the repository. This directory is intentionally represented by this documentation file only.

---

© 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.

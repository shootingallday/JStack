# PostgreSQL (19.0, checked 2026-11-27)

- **Every DDL migration starts with `SET lock_timeout = '3s'`** and retries when it fires: an ALTER waiting on its lock queues every later query on the table.
- **New in 19:** `REPACK (CONCURRENTLY)` replaces `VACUUM FULL` and `CLUSTER`; `INSERT ... ON CONFLICT (key) DO SELECT RETURNING *` is get-or-create in one round trip; `ADD CONSTRAINT t_col_nn NOT NULL col NOT VALID` then `VALIDATE`; `uuidv7()` for UUID keys; JIT ships off; `EXPLAIN` includes BUFFERS and adds `IO`; lock waits are logged by default. Check the driver supports 19 (pgx v5.13 predates it).
- **Timeouts on the app's role, not server-wide:** `ALTER ROLE app SET statement_timeout = '30s'` and `idle_in_transaction_session_timeout = '60s'`.
- **One server per machine, one database per worktree,** cloned from a migrated template: `CREATE DATABASE app_wt_x TEMPLATE app_template;`, nothing connected to the template while it copies. `file_copy_method = clone` with `STRATEGY = FILE_COPY` makes it copy-on-write where the file system allows.
- **Throwaway test servers run without durability:** `fsync = off`, `synchronous_commit = off`, `full_page_writes = off`, only on data you can rebuild.

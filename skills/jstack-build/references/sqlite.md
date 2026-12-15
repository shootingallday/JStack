# SQLite (3.54.1, checked 2026-11-27)

- **3.51.3 or later.** Every version from 3.7.0 through 3.51.2 can corrupt a WAL database when two connections write, or fold the WAL back into the database, at once. Drivers carry their own copy, so check `SELECT sqlite_version()` from inside the app. If Python links an affected version, use `apsw` or a newer build. modernc v1.63 has 3.54.1.
- **Pragmas on every connection** through the DSN or a connect hook (`journal_mode = WAL`, `busy_timeout = 5000`, `synchronous = NORMAL`, `foreign_keys = ON`); one `Exec` sets only the pooled connection it got. Write transactions use `BEGIN IMMEDIATE`, tables are `STRICT`.
- **Live databases stay out of synced folders and network shares:** a sync tool copies the file mid-write without its `-wal`. Sync a `VACUUM INTO` copy instead.
- **One database file per worktree,** in an ignored folder, built by the migrations.
- **`.diskused` in the shell** replaces `sqlite3_analyzer`.

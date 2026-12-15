# DuckDB (2.0.1 LTS, checked 2026-11-27)

- **2.0 changes:** lambdas are `list_transform(l, lambda x: x + 1)` (`x -> x + 1` is off); 1.x can't open a file 2.0 wrote, so every reader of a shared file upgrades together; `MERGE` and `UPDATE ... FROM` update a target row once per matching source row in 2.0.1, so dedupe the source first.
- **Keys and indexes only for a real rule:** a primary key can slow loading without helping joins or aggregates. Sort on write by the filter columns so zonemaps skip row groups.
- **One writer process per file;** others open it `READ_ONLY`. Several writer processes go through a Quack server (`CALL quack_serve(token = ...)`, clients `ATTACH 'quack:localhost'`) or DuckLake 1.1 with a Postgres catalog.
- **Python: every result read out** (or `complete()`, or a cursor per thread); a half-read result blocks the connection with `ResourceInUseException`.
- **Cap each process when agents share a machine.** Each defaults to 80% of RAM and every core: `SET memory_limit = '4GB'; SET threads = 4;`, with `temp_directory` on fast local storage.
- **Give each worktree its own `.duckdb` file;** read-write files stay out of synced folders and network shares.
- **The CLI's agent mode** (on when `AI_AGENT` is set and stdout isn't a terminal) gives Markdown tables capped at 1,000 rows and JSON errors; `uvx duckdb-cli` runs it with nothing installed.
- **Compare glibc and musl (Alpine) builds** on the actual workload.

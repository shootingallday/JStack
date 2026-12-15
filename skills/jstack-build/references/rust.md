# Rust (1.100, checked 2026-11-27)

## Writing it

- **Lints in the root `Cargo.toml`,** with `[lints] workspace = true` in each member: `unsafe_code = "forbid"` under `[workspace.lints.rust]`, and these clippy lints at `"warn"`: `redundant_clone`, `implicit_clone`, `needless_pass_by_value`, `inefficient_to_string`, `format_push_string`, `large_futures`, `unused_async`, `cast_possible_truncation`, `unwrap_used`, `dbg_macro`, `todo`.
- **Release profile:** `lto = "fat"`, `codegen-units = 1`, `debug = "line-tables-only"`. `panic = "abort"` only for CLIs and batch jobs. Keep `mimalloc` only if it measures faster.

## Working on it

- **Each worktree builds into its own folder outside it,** on a copy-on-write volume when available, e.g. `~/.cargo-target/<worktree folder>`. A machine-wide `target-dir` makes parallel agents wait on one lock.
- **New worktrees can start warm:** clone a compatible build directory on a copy-on-write volume and measure the effect. 1.100 changed the build folder's layout.
- **The main checkout keeps no incremental output:** `[build] incremental = false` in its untracked `.cargo/config.toml`.
- **Dev profile:** `debug = "line-tables-only"`, dependencies `debug = false`, plus `split-debuginfo = "unpacked"` on macOS and Linux. Dependencies at `opt-level = 3`, workspace crates at 1, build-only proc macros (`syn`, `thiserror-impl`, `zerocopy-derive`) at 0.
- **Hot code in its own small crates,** so a one-line edit rebuilds one crate.
- **A `worktree` profile** inheriting release without LTO, for release-speed jobs in worktrees.
- **`build.warnings = "deny"` in `.cargo/config.toml`, never `RUSTFLAGS=-Dwarnings`:** a change in `RUSTFLAGS` rebuilds every dependency.
- **Linker: the default LLD on Linux x86_64**; nothing to set.
- **`cargo check` for feedback,** tests on `cargo-nextest`, `cargo-hakari` for many-crate workspaces.
- **rust-analyzer builds into its own folder** (`"rust-analyzer.cargo.targetDir": true`), so the editor never holds an agent's lock.
- **`global-min-publish-age = "7 days"`** under `[registry]` in `~/.cargo/config.toml`.
- **Disk:** `cargo sweep` per project, [Cleanup](../../jstack-cleanup/SKILL.md) for whole worktrees.

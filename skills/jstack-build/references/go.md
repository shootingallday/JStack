# Go (1.27, golangci-lint 2.15, gopls 0.24, checked 2026-11-27)

## Writing it

- **Newer Go made these pointless:** `io.Copy(io.Discard, resp.Body)` before Close (1.27 drains a small body), `automaxprocs` (GOMAXPROCS follows the cgroup limit since 1.25), `v := v` in loops, stopping `time.After` timers. After raising the `go` line, run `go fix ./...`.
- **The standard library first:** `uuid`, `encoding/json` (v2-backed), `http.CrossOriginProtection`, `os.Root` for user-supplied paths, `wg.Go(f)`, `errors.AsType[*MyErr]`.
- **Goroutine leaks show in the `goroutineleak` profile** (`/debug/pprof/goroutineleak`). A CPU profile saved as `default.pgo` in the main package enables profile-guided optimization.
- **Containers set `GOMEMLIMIT`.**
- **`.golangci.yml`:**

  ```yaml
  version: "2"
  run:
    allow-parallel-runners: true
  linters:
    default: standard
    enable: [bodyclose, contextcheck, errorlint, fatcontext, gosec, modernize, nilerr, noctx, rowserrcheck, sqlclosecheck]
  formatters:
    enable: [goimports]
  ```

## Working on it

- **Tests run with `-count=1`;** the test-result cache can't see the database or network an end-to-end test touches. Keep the build cache.
- **One `GOCACHE` per machine,** shared by every worktree.
- **golangci-lint holds one lock per machine;** without `allow-parallel-runners` a second run exits after 5 s. Install it as a release binary, not through `go tool` or `go install`. Lint only the branch: `golangci-lint run --new-from-merge-base=main`.
- **`-race` in the end-to-end run only.** It needs cgo (on Windows a mingw-w64 v8+ gcc) and can cost substantial memory.
- **Cap gopls with many worktrees open:** `"gopls": {"memoryLimit": 2000000000, "directoryFilters": ["-**/node_modules"]}`.

# Python (3.15, uv 0.13, ruff 0.17, ty 0.0.112 beta, checked 2026-11-27)

## Writing it

- **The tools:** `uv` for installs and environments, `ruff` for lint and format, `ty` for type checks; editors run ty's and ruff's own language servers (`ruff-lsp` is gone).
- **Annotate every parameter and return.** ty doesn't infer return types by default, so an unannotated function hands callers `Unknown`.
- **Ruff: `extend-select`, never `select`.** Since 0.16 ruff turns on 413 rules by default and `select` replaces them all:

  ```toml
  [tool.ruff.lint]
  extend-select = ["ANN", "ASYNC", "DTZ", "FAST", "PERF", "S", "B904", "RUF006", "TID254", "TID255"]
  ```

- **ty checks against the OS it runs on,** so pin it for consistent results across machines. If a gap in ty blocks real work, use pyright with `typeCheckingMode = "strict"`.

  ```toml
  [tool.ty.environment]
  python-platform = "all"

  [tool.ty.rules]
  all = "error"
  ```

- **Polars 2's lazy `collect()` streams,** which drops row order through `group_by`, joins and `unpivot`: add `.sort()` or `maintain_order=` where order matters.
- **3.15's `lazy import heavy_module`** at module scope makes a CLI load only what a run uses. On 3.14+, drop `from __future__ import annotations` and quoted forward references.
- **Pick the interpreter build on purpose.** uv takes a free-threaded build if it's first on PATH, and the 3.15 macOS installer defaults to one. Request `3.15+gil`, or `3.15t` only for CPU-bound threads.
- **Profile with `python -m profiling.sampling run --flamegraph -o profile.html app.py`,** or `attach <pid>`.

## Working on it

- **uv's cache on the worktrees' volume,** so packages link. Set `UV_CACHE_DIR` as needed. Check cache compatibility before sharing: 0.13 changed the cache format.
- **`exclude-newer = "7 days"`** under `[tool.uv]` keeps out a just-compromised release.

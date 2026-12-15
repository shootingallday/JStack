# FastAPI (0.165, Starlette 1.10, Pydantic 2.14, Uvicorn 0.54, checked 2026-11-27)

- **Check FastAPI's own guidance** for the installed version.
- **The thread pool holds 40 per worker,** shared by every `def` endpoint and dependency. Trivial dependencies and endpoints are `async def`, since the thread hop costs more than they do. Blocking work inside `async def` goes through `anyio.to_thread.run_sync`.
- **Return Pydantic types;** they serialize in Rust. `JSONResponse` falls back to Python's json, and `ORJSONResponse` and `UJSONResponse` are deprecated.
- **Bodies are unlimited by default:** set `FastAPI(max_body_size=...)`, and `form_limits` for multipart.
- **`Depends(get_db, max_concurrency=N)`** caps pool users, declared once as an `Annotated` alias since each `Depends()` makes its own limit. **`Depends(get_db, scope="function")`** releases the session before a stream; the default holds it for the whole response.
- **JSON `null` isn't "use the default":** it fails a non-nullable field that has one.
- **A stalled event loop:** `python -m asyncio pstree <pid>`.
- **One port per worktree** (`fastapi dev --port <n>`), and the entry point in `pyproject.toml` (`[tool.fastapi] entrypoint = "app.main:app"`). Production runs `fastapi run --workers N`; size DB pools for workers times the per-worker limit.

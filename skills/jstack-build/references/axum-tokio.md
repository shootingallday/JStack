# Axum and Tokio (axum 0.8.9, tokio 1.54, tower-http 0.7, checked 2026-11-27)

- **Path params are `/{id}` and `/{*rest}`.** The 0.7 form `/:id` compiles, then panics when the router is built.
- **Extractors are plain `async fn`** (native async traits; drop `#[async_trait]`). An `Option<T>` extractor needs `OptionalFromRequestParts`.
- **`.layer()` wraps only routes already added;** routes added after it run without it. One server-wide cap is `GlobalConcurrencyLimitLayer`; `ConcurrencyLimitLayer` under `Router::layer` limits each route separately.
- **Timeouts and limits:** `TimeoutLayer::with_status_code(StatusCode::REQUEST_TIMEOUT, ...)`; `RequestBodyDeadlineLayer` caps total upload time, since the idle timeout resets on every trickled byte; `Json`, `Bytes` and `Form` stop at 2 MB, a streamed `Body` needs `RequestBodyLimitLayer`. 0.8.9's `serve` has no header read timeout: run behind a proxy or serve with `hyper-util` until 0.9.
- **One `reqwest::Client` in `AppState`** with `.timeout()` and `.connect_timeout()`; the default is none.
- **`CatchPanicLayer`** turns a panic into a 500 instead of a dropped connection.
- **End-to-end checks bind port 0** and read `local_addr()`, so parallel worktrees never fight over a port.
- **Tokio features listed, not `full`:** `rt-multi-thread`, `macros`, `net`, `time`, `sync`, `signal`. `--cfg tokio_unstable` goes in `.cargo/config.toml`, never ad hoc in `RUSTFLAGS`.

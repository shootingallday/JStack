# Tauri (2.12.7, checked 2026-11-27)

- **Commands are `async fn` with owned arguments** (`String`, not `&str`); a sync command runs on the main thread and freezes the window. One that takes `State<'_, T>` returns a `Result`.
- **Every command in one `generate_handler![...]`;** a second `.invoke_handler` silently replaces the first. Arguments arrive from JS with camelCase keys.
- **Bytes out as `tauri::ipc::Response::new(bytes)`;** a returned `Vec<u8>` becomes a JSON array of numbers. Streams go through a `tauri::ipc::Channel<T>` argument.
- **`listen()` resolves to the unlisten function:** in a React effect, `return () => { p.then((off) => off()) }`.
- **Managed state is `app.manage(Mutex::new(S))`** with no `Arc`.
- **Your own commands are callable from every window until listed** in `build.rs`, then granted per window in `src-tauri/capabilities/<name>.json`:

  ```rust
  tauri_build::try_build(
      tauri_build::Attributes::new()
          .app_manifest(tauri_build::AppManifest::new().commands(&["save", "load"])),
  )
  .unwrap();
  ```

- **Plugin permissions as narrow as the job** (`fs:allow-read-text-file` scoped to one folder); `$APPLOCALDATA/**` stays out of every scope.
- **The template ships `"csp": null`:** set one from the start (`"default-src": "'self'"`, `"connect-src": "ipc: http://ipc.localhost"`). `"build": { "removeUnusedCommands": true }` trims the release.
- **Each worktree runs `tauri dev` on its own port.** The template pins Vite to 1420 with `strictPort`; read the port from an env var and pass `tauri dev --config '{"build":{"devUrl":"http://localhost:<port>"}}'`. The Rust side follows [Rust](rust.md).
- **End-to-end through WebdriverIO with `@wdio/tauri-service`,** which runs on the Mac too; `tauri-driver` alone covers only Windows and Linux.

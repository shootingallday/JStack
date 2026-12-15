# Electron (45, checked 2026-11-27)

- **A sandboxed preload has no `Buffer`, `setImmediate` or `events`/`timers`/`url` shims since 45.** Use `Uint8Array`, `TextEncoder`, `queueMicrotask`, `URL`, `EventTarget`, or bundle the package.
- **The preload exposes one function per action;** never `ipcRenderer` or a raw callback. Every `ipcMain.handle` checks `event.senderFrame.origin` against an allowlist first.
- **The app loads from a custom scheme through `protocol.handle`,** never `file://`.
- **Fuses flipped at package time** with `@electron/fuses`: `RunAsNode`, `EnableNodeOptionsEnvironmentVariable`, `EnableNodeCliInspectArguments`, `GrantFileProtocolExtraPrivileges` off; `EnableCookieEncryption`, `EnableEmbeddedAsarIntegrityValidation`, `OnlyLoadAppFromAsar` on. Check with `npx @electron/fuses read --app <path>`.
- **`safeStorage` through `encryptStringAsync` and `decryptStringAsync`;** the sync methods are gone in 46.
- **Each worktree's dev copy gets its own `userData`,** set with `app.setPath` before `requestSingleInstanceLock()`, or a second worktree's app quits on launch.
- **The Electron binary downloads on first run into a shared cache** (no postinstall since 42), so Bun skipping lifecycle scripts is fine; `npx install-electron` fetches it ahead.
- **Native modules are rebuilt for Electron's ABI** (`@electron/rebuild`); one built for Bun or Node crashes on load. Verify the packaged app, not only the dev server.
